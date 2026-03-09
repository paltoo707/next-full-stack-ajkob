'use client'

import { uploadFile } from "./action"

export default function FileUpload() {
    return(
        <div className="p-10 max-w-xl ma-auto space-y-4">
            <h1 className="text-2xl font-bold">Cloudinary File Upload</h1>

            <form action={uploadFile} className="space-y-4 border p-4 rounded shadow">
                <div>
                    <label className="block text-sm font-medium mb-1">Select Image</label>
                    <input 
                        type="file"
                        name="imageLink"
                        accept="image/*"
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-300 file:text-gray-900 hover:file:bg-blue-100" 
                    />
                </div>
                <button 
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Upload to Cloudinary
                </button>
            </form>
        </div>
    )
}