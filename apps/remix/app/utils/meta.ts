import { NEXT_PUBLIC_WEBAPP_URL } from '@documenso/lib/constants/app';
import { i18n, type MessageDescriptor } from '@lingui/core';

export const appMetaTags = (title?: MessageDescriptor) => {
  const description =
    'clear sign は、契約書をオンラインで安全に締結できる無料のクラウド電子契約サービスです。立会人型の電子署名で、印刷・郵送・押印の手間をゼロに。日本語対応・シンプルな操作で、誰でもすぐに契約業務をデジタル化できます。';

  return [
    {
      title: title ? `${i18n._(title)} - clear sign` : 'clear sign - 無料のクラウド電子契約',
    },
    {
      name: 'description',
      content: description,
    },
    {
      name: 'keywords',
      content:
        'clear sign, 電子契約, 電子署名, 無料, クラウドサイン 代替, 契約書, オンライン契約, 立会人型, ペーパーレス, 電子帳簿保存法',
    },
    {
      name: 'author',
      content: 'clear AI株式会社',
    },
    {
      name: 'robots',
      content: 'index, follow',
    },
    {
      property: 'og:title',
      content: 'clear sign - 無料のクラウド電子契約',
    },
    {
      property: 'og:description',
      content: description,
    },
    {
      property: 'og:image',
      content: `${NEXT_PUBLIC_WEBAPP_URL()}/opengraph-image.jpg`,
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:site',
      content: '@clearai_jp',
    },
    {
      name: 'twitter:description',
      content: description,
    },
    {
      name: 'twitter:image',
      content: `${NEXT_PUBLIC_WEBAPP_URL()}/opengraph-image.jpg`,
    },
  ];
};
