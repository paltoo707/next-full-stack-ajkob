'use server'

import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
    api_key: process.env.CLOUDINARY_API_KEY!,
    api_secret: process.env.CLOUDINARY_API_SECRET!,
})

export async function uploadFile(formData: FormData): Promise<void> {
    const file = formData.get('imageLink') as File

    if (!file) return

    const timestamp = Date.now()
    const extension = file.name.split('.').pop()
    const fileName = `${timestamp}.${extension}`
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    try {
        await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream({
                folder: 'next-full-stack-ajkob',
                public_id: fileName,
                resource_type: 'auto',
                overwrite: true,
            },
            (error, result) => {
                if (error) reject(error)
                else resolve(result)
            })

            stream.end(buffer)
        })
    } catch (error) {
        console.error('Error uploading image:', error)
    }
}