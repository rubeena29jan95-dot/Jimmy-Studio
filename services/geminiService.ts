
import { GoogleGenAI, Modality } from '@google/genai';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function urlToGenerativePart(url: string, mimeType: string) {
  // Handle data URLs efficiently
  if (url.startsWith('data:')) {
    const [header, data] = url.split(',');
    const actualMimeType = header.match(/:(.*?);/)?.[1] || mimeType;
    return {
      inlineData: {
        data: data,
        mimeType: actualMimeType,
      },
    };
  }

  // Handle blob URLs and other fetchable URLs
  const response = await fetch(url);
  const blob = await response.blob();
  const arrayBuffer = await blob.arrayBuffer();
  
  // Safe base64 encoding to prevent stack overflow on large images
  let binary = '';
  const bytes = new Uint8Array(arrayBuffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);

  return {
    inlineData: {
      data: base64,
      mimeType: blob.type || mimeType,
    },
  };
}


export const enhanceImage = async (imageSrc: string, prompt: string): Promise<string> => {
  try {
    // The mimeType passed here is a fallback. urlToGenerativePart will try to determine the correct type.
    const imagePart = await urlToGenerativePart(imageSrc, "image/png");
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          imagePart,
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to enhance image. Please check your API key and network connection.');
  }
};
