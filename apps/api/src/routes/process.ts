import { FastifyInstance } from 'fastify'
import { processImage, processRawImage } from '../services/image-processor'
import { getPresetById, ProcessingOptions } from '@pixelperfect/shared'

export async function processImageRoute(fastify: FastifyInstance) {
  // Single image processing
  fastify.post('/api/process', async (request, reply) => {
    const data = await request.file()

    if (!data) {
      return reply.code(400).send({ error: 'No file uploaded' })
    }

    const presetId = (request.query as any).preset || 'instagram-feed-portrait'
    const quality = parseInt((request.query as any).quality || '90')

    const preset = getPresetById(presetId)
    if (!preset) {
      return reply.code(400).send({ error: 'Invalid preset' })
    }

    try {
      const buffer = await data.toBuffer()
      const isRaw = data.filename?.toLowerCase().match(/\.(arw|cr2|nef|dng|raw)$/i)

      let result
      if (isRaw) {
        result = await processRawImage(buffer, preset, data.filename || 'image.raw')
      } else {
        result = await processImage(buffer, {
          presetId,
          quality,
        })
      }

      return reply.send({
        success: true,
        data: result,
      })
    } catch (error: any) {
      fastify.log.error(error)
      return reply.code(500).send({
        error: 'Processing failed',
        message: error.message,
      })
    }
  })
}

export async function processBatchRoute(fastify: FastifyInstance) {
  // Batch image processing
  fastify.post('/api/process/batch', async (request, reply) => {
    const files = request.files()
    const presetId = (request.query as any).preset || 'instagram-feed-portrait'
    const quality = parseInt((request.query as any).quality || '90')

    const preset = getPresetById(presetId)
    if (!preset) {
      return reply.code(400).send({ error: 'Invalid preset' })
    }

    const results: Array<{
      id: string
      name: string
      success: boolean
      data?: any
      error?: string
    }> = []

    for await (const file of files) {
      try {
        const buffer = await file.toBuffer()
        const isRaw = file.filename?.toLowerCase().match(/\.(arw|cr2|nef|dng|raw)$/i)

        let result
        if (isRaw) {
          result = await processRawImage(buffer, preset, file.filename || 'image.raw')
        } else {
          result = await processImage(buffer, {
            presetId,
            quality,
          })
        }

        results.push({
          id: Math.random().toString(36).substring(7),
          name: file.filename || 'unknown',
          success: true,
          data: result,
        })
      } catch (error: any) {
        results.push({
          id: Math.random().toString(36).substring(7),
          name: file.filename || 'unknown',
          success: false,
          error: error.message,
        })
      }
    }

    return reply.send({
      success: true,
      results,
      total: results.length,
      succeeded: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length,
    })
  })
}
