import type { Lang } from '../i18n/content';

export function buildWhatsappUrl(lang: Lang, projectName?: string): string {
  let msg: string;
  if (projectName) {
    msg =
      lang === 'ar'
        ? `مرحباً إسلام، اطّلعت على مشروع «${projectName}» في موقعك وأود مناقشة مشروع مشابه أو فرصة عمل.`
        : `Hi Eslam, I just reviewed "${projectName}" on your portfolio and would like to discuss a similar project or opportunity.`;
  } else {
    msg =
      lang === 'ar'
        ? 'مرحباً إسلام، اطّلعت على موقع أعمالك وأود مناقشة مشروع تصميم أو فرصة عمل.'
        : 'Hi Eslam, I saw your portfolio and would like to discuss a design project or role.';
  }
  return `https://wa.me/96876677909?text=${encodeURIComponent(msg)}`;
}
