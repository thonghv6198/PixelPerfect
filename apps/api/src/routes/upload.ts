import { FastifyInstance } from 'fastify'
import { v4 as uuidv4 } from 'uuid'

export async function uploadRoute(fastify: FastifyInstance) {
  fastify.post('/api/upload', async (request, reply) => {
    const files = request.files()
    const uploadedFiles: Array<{
      id: string
      name: string
      size: number
      type: string
      isRaw: boolean
    }> = []

    for await (const file of files) {
      const isRaw = file.filename?.toLowerCase().endsWith('.arw') ||
        file.filename?.toLowerCase().endsWith('.cr2') ||
        file.filename?.toLowerCase().endsWith('.nef') ||
        file.filename?.toLowerCase().endsWith('.dng') ||
        file.filename?.toLowerCase().endsWith('.raw')

      uploadedFiles.push({
        id: uuidv4(),
        name: file.filename || 'unknown',
        size: file.file.bytesRead,
        type: file.mimetype || 'application/octet-stream',
        isRaw,
      })
    }

    return reply.send({
      success: true,
      files: uploadedFiles,
    })
  })
}
