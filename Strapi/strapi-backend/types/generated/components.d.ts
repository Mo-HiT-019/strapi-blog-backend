import type { Schema, Struct } from '@strapi/strapi';

export interface BlogContentBlock extends Struct.ComponentSchema {
  collectionName: 'components_blog_content_blocks';
  info: {
    displayName: 'Content Block';
  };
  attributes: {
    description: Schema.Attribute.Text;
    Heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface CommonSeo extends Struct.ComponentSchema {
  collectionName: 'components_common_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    meta_description: Schema.Attribute.Text;
    meta_title: Schema.Attribute.String;
    og_image: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog.content-block': BlogContentBlock;
      'common.seo': CommonSeo;
    }
  }
}
