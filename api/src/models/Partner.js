import mongoose from 'mongoose';

// Partners shown on the Home page ("Our Partners"), managed in Admin → Partners.
// The logo is stored in the document itself (small PNG/JPEG/WebP, see LOGO_MAX_BYTES) so it needs no file
// storage and survives redeploys; it is served by GET /api/v1/partners/:id/logo. `logoVersion` changes on
// every upload so the public URL (…/logo?v=<version>) can be cached forever.
export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
export const LOGO_MAX_BYTES = 512 * 1024;

const partnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 300, default: '' },
    websiteUrl: { type: String, trim: true, maxlength: 300, default: '' },
    order: { type: Number, default: 0, min: 0, max: 9999, index: true },
    isActive: { type: Boolean, default: true, index: true },
    logo: {
      data: { type: Buffer, select: false },
      contentType: { type: String, enum: [...LOGO_TYPES, null], default: null },
      size: { type: Number, default: 0 },
    },
    logoVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

/** Public shape (no logo bytes). */
partnerSchema.methods.toPublic = function toPublic() {
  return {
    id: this._id.toString(),
    name: this.name,
    description: this.description,
    websiteUrl: this.websiteUrl,
    order: this.order,
    isActive: this.isActive,
    logoUrl: this.logo?.contentType ? `/api/v1/partners/${this._id}/logo?v=${this.logoVersion}` : null,
    updatedAt: this.updatedAt,
  };
};

export const Partner = mongoose.model('Partner', partnerSchema);
