'use strict';
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::resource.resource', ({ strapi }) => ({
  async find(ctx) {
    try {
      const { data, meta } = await super.find(ctx);
      const transformedData = data.map(item => ({
        id: item.id,
        title: item.title,
        content: item.content,
        pdf: item.pdf.url
      }));

      return { data: transformedData, meta };
    } catch (err) {
      strapi.log.error('Controller error:', err);
      ctx.throw(500, 'Server error');
    }
  }
}));