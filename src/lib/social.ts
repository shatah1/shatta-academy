export type SocialLinks = {
  youtube: string
  telegram: string
  facebook: string
  whatsapp: string
}

export const SOCIAL: SocialLinks = {
  youtube: 'https://www.youtube.com/@Shatta.academy',
  telegram: 'https://t.me/',
  facebook: 'https://facebook.com/',
  whatsapp: 'https://wa.me/',
}

// YouTube "latest videos" in a static SPA without API key:
// Use an embed to the channel videos page.
export const YOUTUBE_WIDGET_EMBED = 'https://www.youtube.com/embed?listType=user_uploads&list=Shatta.academy'
