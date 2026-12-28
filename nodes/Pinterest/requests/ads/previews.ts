import type { IDataObject, IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { getAdsAdAccountId, parseAdsJson, splitAdsIds } from './common';

export async function createAdPreviewRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdsJson.call(this, itemIndex, 'Ad preview request') as IDataObject;
	const hasPin = typeof body.pin_id === 'string' && body.pin_id.trim() !== '';
	const hasImage = typeof body.image_url === 'string' && body.image_url.trim() !== '';
	const hasShopping =
		typeof body.catalog_product_group_id === 'string' &&
		body.catalog_product_group_id.trim() !== '' &&
		typeof body.creative_type === 'string' &&
		body.creative_type.trim() !== '';
	if ([hasPin, hasImage, hasShopping].filter(Boolean).length !== 1) {
		throw new NodeOperationError(
			this.getNode(),
			'Provide exactly one preview source: pin_id, image_url with title, or catalog_product_group_id with creative_type',
			{ itemIndex },
		);
	}
	if (hasImage && (typeof body.title !== 'string' || !body.title.trim())) {
		throw new NodeOperationError(this.getNode(), 'title is required when image_url is provided', {
			itemIndex,
		});
	}
	if (hasShopping) {
		if (!/^\\d+$/.test(body.catalog_product_group_id as string)) {
			throw new NodeOperationError(this.getNode(), 'catalog_product_group_id must be numeric', {
				itemIndex,
			});
		}
		if (
			!['SHOPPING', 'COLLECTION', 'CAROUSEL', 'MAX_WIDTH_COLLECTION'].includes(
				body.creative_type as string,
			)
		) {
			throw new NodeOperationError(
				this.getNode(),
				'creative_type must be SHOPPING, COLLECTION, CAROUSEL, or MAX_WIDTH_COLLECTION for a catalog preview',
				{ itemIndex },
			);
		}
		if (
			body.creative_type === 'COLLECTION' &&
			!(typeof body.hero_pin_id === 'string' && body.hero_pin_id.trim()) &&
			!(
				typeof body.hero_image_url === 'string' &&
				body.hero_image_url.trim() &&
				typeof body.hero_image_title === 'string' &&
				body.hero_image_title.trim()
			)
		) {
			throw new NodeOperationError(
				this.getNode(),
				'COLLECTION previews require hero_pin_id or both hero_image_url and hero_image_title',
				{ itemIndex },
			);
		}
	}
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/ad_previews`,
		body,
	};
}

export async function createAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const body = parseAdsJson.call(
		this,
		itemIndex,
		'Ad preview records body',
		true,
		100,
	) as IDataObject[];
	for (const entry of body) {
		if (typeof entry.ad_group_id !== 'string' || !/^\d{1,18}$/.test(entry.ad_group_id)) {
			throw new NodeOperationError(
				this.getNode(),
				'Each preview record requires a numeric ad_group_id of up to 18 digits',
				{ itemIndex },
			);
		}
	}
	return {
		method: 'POST',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		body,
	};
}

export async function getAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs: IDataObject = {
		ad_group_ids: splitAdsIds.call(this, itemIndex, 'ad_group_ids', 250, true),
	};
	return {
		method: 'GET',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		qs,
		arrayFormat: 'repeat',
	};
}

export async function deleteAdPreviewRecordsRequest(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<IHttpRequestOptions> {
	const qs: IDataObject = {
		ad_group_ids: splitAdsIds.call(this, itemIndex, 'ad_group_ids', 250, true),
	};
	return {
		method: 'DELETE',
		url: `/ad_accounts/${getAdsAdAccountId.call(this, itemIndex)}/campaign_ad_preview`,
		qs,
		arrayFormat: 'repeat',
	};
}
