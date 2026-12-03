import { supabase } from '../utils/supabase'

const BUCKET = 'photos'
const LEADING_PREFIX = /^\d+-[a-z0-9]{8}-/

const captionFromName = (name: string) => {
  const withoutPrefix = name.replace(LEADING_PREFIX, '')
  const withoutExtension = withoutPrefix.replace(/\.[^.]+$/, '')
  const caption = decodeURIComponent(withoutExtension)
    .replace(/[-_]+/g, ' ')
    .trim()

  return caption || 'Anı'
}

export default defineEventHandler(async () => {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .list('', {
      limit: 1000,
      sortBy: { column: 'created_at', order: 'desc' },
    })

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    })
  }

  return (data ?? [])
    .filter(file => file.id && file.name && !file.name.startsWith('.'))
    .map((file) => {
      const { data: publicUrl } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(file.name)

      return {
        id: file.id ?? file.name,
        url: publicUrl.publicUrl,
        caption: captionFromName(file.name),
        createdAt: file.created_at,
      }
    })
})
