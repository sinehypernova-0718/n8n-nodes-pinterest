import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeApiError, NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';
import { PINTEREST_API_BASE_URL } from './constants';
import {
	abTestFields,
	adAccountFields,
	adGroupsFields,
	adsFields,
	boardFields,
	campaignFields,
	entityHistoryFields,
	mediaFields,
	mediaLibraryFields,
	pinFields,
	userAccountFields,
} from './descriptions';
import { mapPinterestApiError } from './errors';
import {
	listAbTestsRequest,
	listAdGroupsRequest,
	createAdGroupsRequest,
	updateAdGroupsRequest,
	getAdGroupRequest,
	getAdGroupAnalyticsRequest,
	getAdGroupTargetingAnalyticsRequest,
	getAdGroupAudienceSizingRequest,
	getDynamicTitlesUploadUrlRequest,
	getDynamicTitlesDownloadUrlRequest,
	getDynamicTitlesStatusRequest,
	processDynamicTitlesCsvRequest,
	getAdGroupBidFloorsRequest,
	listAdGroupsByPromotionIdsRequest,
	listAdsRequest,
	getAdRequest,
	createAdsRequest,
	updateAdsRequest,
	getAdAnalyticsRequest,
	getAdTargetingAnalyticsRequest,
	createAdPreviewRequest,
	createAdPreviewRecordsRequest,
	getAdPreviewRecordsRequest,
	deleteAdPreviewRecordsRequest,
	listCampaignsRequest,
	createCampaignsRequest,
	updateCampaignsRequest,
	getCampaignRequest,
	getCampaignAnalyticsRequest,
	getCampaignDeliveryEstimatesRequest,
	getCampaignTargetingAnalyticsRequest,
	getPinsAnalyticsRequest,
	createAbTestRequest,
	getAbTestRequest,
	updateAbTestRequest,
	listAdAccountsRequest,
	createAdAccountRequest,
	getAdAccountRequest,
	getAdAccountAnalyticsRequest,
	getMmmReportRequest,
	createMmmReportRequest,
	getAnalyticsReportRequest,
	createAnalyticsReportRequest,
	getConversionProductReportRequest,
	createConversionProductReportRequest,
	deleteSandboxAdAccountDataRequest,
	getAdAccountTargetingAnalyticsRequest,
	listAdAccountTemplatesRequest,
	createTemplateAnalyticsReportRequest,
	addProductTagsRequest,
	createBoardRequest,
	createBoardSectionRequest,
	createPinRequest,
	deleteBoardRequest,
	deleteBoardSectionRequest,
	deletePinRequest,
	getBoardRequest,
	getMediaRequest,
	createMediaLibraryAssetsRequest,
	deleteMediaLibraryAssetsRequest,
	getMediaLibraryAssetRequest,
	listMediaLibraryAssetsRequest,
	normalizeMediaLibraryAssetDeletion,
	updateMediaLibraryAssetsRequest,
	getMultiplePinsRequest,
	getPinAnalyticsRequest,
	getPinRequest,
	getUserAccountRequest,
	getAnalyticsRequest,
	getTopPinsAnalyticsRequest,
	getTopVideoPinsAnalyticsRequest,
	listLinkedBusinessesRequest,
	listFollowersRequest,
	listFollowingRequest,
	listFollowingBoardsRequest,
	followUserRequest,
	getWebsitesRequest,
	verifyWebsiteRequest,
	unverifyWebsiteRequest,
	getWebsiteVerificationCodeRequest,
	listFollowingInterestsRequest,
	getEntityHistoryRequest,
	listBoardPinsRequest,
	listBoardSectionPinsRequest,
	listBoardSectionsRequest,
	listBoardsRequest,
	listMediaRequest,
	listPinsRequest,
	listProductTagsRequest,
	normalizeMediaUpload,
	normalizeMediaUploadList,
	normalizeProductTagRemovalResponse,
	removeProductTagsRequest,
	savePinRequest,
	updateBoardRequest,
	updateBoardSectionRequest,
	updatePinRequest,
	uploadMediaVideo,
} from './requests';

type AdAccountPageBuilder = (
	this: IExecuteFunctions,
	itemIndex: number,
	bookmark?: string,
) => Promise<IHttpRequestOptions>;

type AbTestPageBuilder = (
	this: IExecuteFunctions,
	itemIndex: number,
	bookmark?: string,
) => Promise<IHttpRequestOptions>;

async function collectAbTestPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
	buildPage: AbTestPageBuilder,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '')
		seenBookmarks.add(initialBookmark);
	let requestOptions = firstPageRequest;
	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				{
					baseURL: PINTEREST_API_BASE_URL,
					json: true,
					...requestOptions,
				},
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}
		if (Array.isArray(response?.items)) collected.push(...(response.items as IDataObject[]));
		if (collected.length >= limit) break;
		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);
		requestOptions = await buildPage.call(this, itemIndex, nextBookmark);
	}
	return returnAll ? collected : collected.slice(0, limit);
}

async function collectAdAccountPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
	buildPage: AdAccountPageBuilder,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '')
		seenBookmarks.add(initialBookmark);
	let requestOptions = firstPageRequest;
	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				{
					baseURL: PINTEREST_API_BASE_URL,
					json: true,
					...requestOptions,
				},
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}
		if (Array.isArray(response?.items)) collected.push(...(response.items as IDataObject[]));
		if (collected.length >= limit) break;
		const bookmark = response?.bookmark;
		if (typeof bookmark !== 'string' || bookmark === '' || seenBookmarks.has(bookmark)) break;
		seenBookmarks.add(bookmark);
		requestOptions = await buildPage.call(this, itemIndex, bookmark);
	}
	return returnAll ? collected : collected.slice(0, limit);
}

async function collectPinListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listPinsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectMediaListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		collected.push(...normalizeMediaUploadList(response, this.getNode(), itemIndex));

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listMediaRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectMediaLibraryAssetPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);
	const collected: IDataObject[] = [];
	const seenTokens = new Set<string>();
	const initialToken = firstPageRequest.qs?.pagination_token;
	if (typeof initialToken === 'string' && initialToken !== '') seenTokens.add(initialToken);
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};
	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}
		if (!Array.isArray(response?.assets)) {
			throw new NodeOperationError(
				this.getNode(),
				'Pinterest returned an invalid media library asset list response',
				{ itemIndex },
			);
		}
		collected.push(...(response.assets as IDataObject[]));
		if (collected.length >= limit) break;
		const token = response?.pagination_token;
		if (typeof token !== 'string' || token === '' || seenTokens.has(token)) break;
		seenTokens.add(token);
		const nextPageRequest = await listMediaLibraryAssetsRequest.call(this, itemIndex, token);
		requestOptions = { baseURL: PINTEREST_API_BASE_URL, json: true, ...nextPageRequest };
	}
	return returnAll ? collected : collected.slice(0, limit);
}

async function collectBoardListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listBoardsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return collected;
}

async function collectBoardPinsListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listBoardPinsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return collected;
}

async function collectBoardSectionPinsListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listBoardSectionPinsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return collected;
}

async function collectBoardSectionsListPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listBoardSectionsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return collected;
}

async function collectFollowersPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listFollowersRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectFollowingPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listFollowingRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectFollowingBoardsPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listFollowingBoardsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectWebsitesPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await getWebsitesRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectFollowingInterestsPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await listFollowingInterestsRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

async function collectEntityHistoryPages(
	this: IExecuteFunctions,
	firstPageRequest: IHttpRequestOptions,
	itemIndex: number,
): Promise<IDataObject[]> {
	const returnAll = this.getNodeParameter('returnAll', itemIndex, false) as boolean;
	const limit = returnAll
		? Number.POSITIVE_INFINITY
		: (this.getNodeParameter('limit', itemIndex, 50) as number);

	const collected: IDataObject[] = [];
	const seenBookmarks = new Set<string>();
	let requestOptions: IHttpRequestOptions = {
		baseURL: PINTEREST_API_BASE_URL,
		json: true,
		...firstPageRequest,
	};

	const initialBookmark = firstPageRequest.qs?.bookmark;
	if (typeof initialBookmark === 'string' && initialBookmark !== '') {
		seenBookmarks.add(initialBookmark);
	}

	while (true) {
		let response: IDataObject;
		try {
			response = (await this.helpers.httpRequestWithAuthentication.call(
				this,
				'pinterestOAuth2Api',
				requestOptions,
			)) as IDataObject;
		} catch (error) {
			throw mapPinterestApiError(error, { itemIndex });
		}

		if (Array.isArray(response?.items)) {
			collected.push(...(response.items as IDataObject[]));
		}

		if (collected.length >= limit) {
			break;
		}

		const nextBookmark = response?.bookmark;
		if (
			typeof nextBookmark !== 'string' ||
			nextBookmark === '' ||
			seenBookmarks.has(nextBookmark)
		) {
			break;
		}
		seenBookmarks.add(nextBookmark);

		const nextPageRequest = await getEntityHistoryRequest.call(this, itemIndex, nextBookmark);
		requestOptions = {
			baseURL: PINTEREST_API_BASE_URL,
			json: true,
			...nextPageRequest,
		};
	}

	return returnAll ? collected : collected.slice(0, limit);
}

export class Pinterest implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Pinterest',
		name: 'pinterest',
		icon: { light: 'file:pinterest.svg', dark: 'file:pinterest.dark.svg' },
		group: ['transform'],
		version: 1,
		description:
			'Pinterest integration for n8n. Integrate Pinterest with n8n to automate API workflows, manage content, access analytics, and more.',
		subtitle: '',
		defaults: {
			name: 'Pinterest',
		},
		credentials: [
			{
				name: 'pinterestOAuth2Api',
				required: true,
			},
		],
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,

		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'AB Test',
						value: 'abTest',
					},
					{
						name: 'Ad',
						value: 'ads',
					},
					{
						name: 'Ad Account',
						value: 'adAccount',
					},
					{
						name: 'Ad Group',
						value: 'adGroup',
					},
					{
						name: 'Board',
						value: 'board',
					},
					{
						name: 'Campaign',
						value: 'campaign',
					},
					{
						name: 'Entity History',
						value: 'entityHistory',
					},
					{
						name: 'Media',
						value: 'media',
					},
					{
						name: 'Media Library',
						value: 'mediaLibrary',
					},
					{
						name: 'Pin',
						value: 'pin',
					},
					{
						name: 'User Account',
						value: 'userAccount',
					},
				],
				default: 'pin',
			},
			...pinFields,
			...adAccountFields,
			...adGroupsFields,
			...adsFields,
			...campaignFields,
			...abTestFields,
			...boardFields,
			...mediaFields,
			...mediaLibraryFields,
			...userAccountFields,
			...entityHistoryFields,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let requestOptions: IHttpRequestOptions | undefined;
				let responseData: IDataObject | IDataObject[] | undefined;
				switch (resource) {
					case 'adAccount':
						switch (operation) {
							case 'list':
								requestOptions = await listAdAccountsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createAdAccountRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getAdAccountRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getAdAccountAnalyticsRequest.call(this, i);
								break;
							case 'getMmmReport':
								requestOptions = await getMmmReportRequest.call(this, i);
								break;
							case 'createMmmReport':
								requestOptions = await createMmmReportRequest.call(this, i);
								break;
							case 'getAnalyticsReport':
								requestOptions = await getAnalyticsReportRequest.call(this, i);
								break;
							case 'createAnalyticsReport':
								requestOptions = await createAnalyticsReportRequest.call(this, i);
								break;
							case 'getConversionProductReport':
								requestOptions = await getConversionProductReportRequest.call(this, i);
								break;
							case 'createConversionProductReport':
								requestOptions = await createConversionProductReportRequest.call(this, i);
								break;
							case 'deleteSandboxData':
								requestOptions = await deleteSandboxAdAccountDataRequest.call(this, i);
								break;
							case 'getTargetingAnalytics':
								requestOptions = await getAdAccountTargetingAnalyticsRequest.call(this, i);
								break;
							case 'listTemplates':
								requestOptions = await listAdAccountTemplatesRequest.call(this, i);
								break;
							case 'createTemplateReport':
								requestOptions = await createTemplateAnalyticsReportRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Ad Account operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'adGroup':
						switch (operation) {
							case 'list':
								requestOptions = await listAdGroupsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createAdGroupsRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateAdGroupsRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getAdGroupRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getAdGroupAnalyticsRequest.call(this, i);
								break;
							case 'getTargetingAnalytics':
								requestOptions = await getAdGroupTargetingAnalyticsRequest.call(this, i);
								break;
							case 'getAudienceSizing':
								requestOptions = await getAdGroupAudienceSizingRequest.call(this, i);
								break;
							case 'processDynamicTitlesCsv':
								requestOptions = await processDynamicTitlesCsvRequest.call(this, i);
								break;
							case 'getDynamicTitlesDownloadUrl':
								requestOptions = await getDynamicTitlesDownloadUrlRequest.call(this, i);
								break;
							case 'getDynamicTitlesStatus':
								requestOptions = await getDynamicTitlesStatusRequest.call(this, i);
								break;
							case 'getDynamicTitlesUploadUrl':
								requestOptions = await getDynamicTitlesUploadUrlRequest.call(this, i);
								break;
							case 'getBidFloors':
								requestOptions = await getAdGroupBidFloorsRequest.call(this, i);
								break;
							case 'listByPromotionIds':
								requestOptions = await listAdGroupsByPromotionIdsRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Ad Groups operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'ads':
						switch (operation) {
							case 'createPreview':
								requestOptions = await createAdPreviewRequest.call(this, i);
								break;
							case 'list':
								requestOptions = await listAdsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createAdsRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateAdsRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getAdAnalyticsRequest.call(this, i);
								break;
							case 'getTargetingAnalytics':
								requestOptions = await getAdTargetingAnalyticsRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getAdRequest.call(this, i);
								break;
							case 'createPreviewRecords':
								requestOptions = await createAdPreviewRecordsRequest.call(this, i);
								break;
							case 'getPreviewRecords':
								requestOptions = await getAdPreviewRecordsRequest.call(this, i);
								break;
							case 'deletePreviewRecords':
								requestOptions = await deleteAdPreviewRecordsRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Ads operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'campaign':
						switch (operation) {
							case 'list':
								requestOptions = await listCampaignsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createCampaignsRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateCampaignsRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getCampaignRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getCampaignAnalyticsRequest.call(this, i);
								break;
							case 'getDeliveryEstimates':
								requestOptions = await getCampaignDeliveryEstimatesRequest.call(this, i);
								break;
							case 'getTargetingAnalytics':
								requestOptions = await getCampaignTargetingAnalyticsRequest.call(this, i);
								break;
							case 'getPinsAnalytics':
								requestOptions = await getPinsAnalyticsRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Campaign operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'abTest':
						switch (operation) {
							case 'list':
								requestOptions = await listAbTestsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createAbTestRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getAbTestRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateAbTestRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The AB Test operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'pin':
						switch (operation) {
							case 'addProductTags':
								requestOptions = await addProductTagsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createPinRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getPinRequest.call(this, i);
								break;
							case 'list':
								requestOptions = await listPinsRequest.call(this, i);
								break;
							case 'listProductTags':
								requestOptions = await listProductTagsRequest.call(this, i);
								break;
							case 'getMultiple':
								requestOptions = await getMultiplePinsRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getPinAnalyticsRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updatePinRequest.call(this, i);
								break;
							case 'delete':
								requestOptions = await deletePinRequest.call(this, i);
								break;
							case 'removeProductTags':
								requestOptions = await removeProductTagsRequest.call(this, i);
								break;
							case 'save':
								requestOptions = await savePinRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Pin operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'board':
						switch (operation) {
							case 'create':
								requestOptions = await createBoardRequest.call(this, i);
								break;
							case 'createSection':
								requestOptions = await createBoardSectionRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getBoardRequest.call(this, i);
								break;
							case 'list':
								requestOptions = await listBoardsRequest.call(this, i);
								break;
							case 'listPins':
								requestOptions = await listBoardPinsRequest.call(this, i);
								break;
							case 'listSections':
								requestOptions = await listBoardSectionsRequest.call(this, i);
								break;
							case 'listSectionPins':
								requestOptions = await listBoardSectionPinsRequest.call(this, i);
								break;
							case 'delete':
								requestOptions = await deleteBoardRequest.call(this, i);
								break;
							case 'deleteSection':
								requestOptions = await deleteBoardSectionRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateBoardRequest.call(this, i);
								break;
							case 'updateSection':
								requestOptions = await updateBoardSectionRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Board operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'media':
						switch (operation) {
							case 'upload':
								responseData = await uploadMediaVideo.call(this, i);
								break;
							case 'get':
								requestOptions = await getMediaRequest.call(this, i);
								break;
							case 'list':
								requestOptions = await listMediaRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Media operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'mediaLibrary':
						switch (operation) {
							case 'list':
								requestOptions = await listMediaLibraryAssetsRequest.call(this, i);
								break;
							case 'create':
								requestOptions = await createMediaLibraryAssetsRequest.call(this, i);
								break;
							case 'update':
								requestOptions = await updateMediaLibraryAssetsRequest.call(this, i);
								break;
							case 'delete':
								requestOptions = await deleteMediaLibraryAssetsRequest.call(this, i);
								break;
							case 'get':
								requestOptions = await getMediaLibraryAssetRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Media Library operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'userAccount':
						switch (operation) {
							case 'get':
								requestOptions = await getUserAccountRequest.call(this, i);
								break;
							case 'getAnalytics':
								requestOptions = await getAnalyticsRequest.call(this, i);
								break;
							case 'getTopPinsAnalytics':
								requestOptions = await getTopPinsAnalyticsRequest.call(this, i);
								break;
							case 'getTopVideoPinsAnalytics':
								requestOptions = await getTopVideoPinsAnalyticsRequest.call(this, i);
								break;
							case 'listLinkedBusinesses':
								requestOptions = await listLinkedBusinessesRequest.call(this, i);
								break;
							case 'listFollowers':
								requestOptions = await listFollowersRequest.call(this, i);
								break;
							case 'listFollowing':
								requestOptions = await listFollowingRequest.call(this, i);
								break;
							case 'listFollowingBoards':
								requestOptions = await listFollowingBoardsRequest.call(this, i);
								break;
							case 'followUser':
								requestOptions = await followUserRequest.call(this, i);
								break;
							case 'getWebsites':
								requestOptions = await getWebsitesRequest.call(this, i);
								break;
							case 'verifyWebsite':
								requestOptions = await verifyWebsiteRequest.call(this, i);
								break;
							case 'unverifyWebsite':
								requestOptions = await unverifyWebsiteRequest.call(this, i);
								break;
							case 'getWebsiteVerificationCode':
								requestOptions = await getWebsiteVerificationCodeRequest.call(this, i);
								break;
							case 'listFollowingInterests':
								requestOptions = await listFollowingInterestsRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The User Account operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					case 'entityHistory':
						switch (operation) {
							case 'get':
								requestOptions = await getEntityHistoryRequest.call(this, i);
								break;
							default:
								throw new NodeOperationError(
									this.getNode(),
									`The Entity History operation "${operation}" is not implemented yet`,
									{ itemIndex: i },
								);
						}
						break;
					default:
						throw new NodeOperationError(this.getNode(), `Unsupported resource: ${resource}`, {
							itemIndex: i,
						});
				}

				if (responseData === undefined) {
					if (requestOptions === undefined) {
						throw new NodeOperationError(
							this.getNode(),
							`The ${resource} operation "${operation}" did not produce a request`,
							{ itemIndex: i },
						);
					}

					if (resource === 'abTest' && operation === 'list') {
						responseData = await collectAbTestPages.call(
							this,
							requestOptions,
							i,
							listAbTestsRequest,
						);
					} else if (resource === 'adAccount' && operation === 'list') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listAdAccountsRequest,
						);
					} else if (resource === 'campaign' && operation === 'list') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listCampaignsRequest,
						);
					} else if (resource === 'adGroup' && operation === 'list') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listAdGroupsRequest,
						);
					} else if (resource === 'ads' && operation === 'list') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listAdsRequest,
						);
					} else if (resource === 'adGroup' && operation === 'listByPromotionIds') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listAdGroupsByPromotionIdsRequest,
						);
					} else if (resource === 'adAccount' && operation === 'listTemplates') {
						responseData = await collectAdAccountPages.call(
							this,
							requestOptions,
							i,
							listAdAccountTemplatesRequest,
						);
					} else if (resource === 'pin' && operation === 'list') {
						responseData = await collectPinListPages.call(this, requestOptions, i);
					} else if (resource === 'board' && operation === 'list') {
						responseData = await collectBoardListPages.call(this, requestOptions, i);
					} else if (resource === 'board' && operation === 'listPins') {
						responseData = await collectBoardPinsListPages.call(this, requestOptions, i);
					} else if (resource === 'board' && operation === 'listSections') {
						responseData = await collectBoardSectionsListPages.call(this, requestOptions, i);
					} else if (resource === 'board' && operation === 'listSectionPins') {
						responseData = await collectBoardSectionPinsListPages.call(this, requestOptions, i);
					} else if (resource === 'media' && operation === 'list') {
						responseData = await collectMediaListPages.call(this, requestOptions, i);
					} else if (resource === 'mediaLibrary' && operation === 'list') {
						responseData = await collectMediaLibraryAssetPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'listFollowers') {
						responseData = await collectFollowersPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'listFollowing') {
						responseData = await collectFollowingPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'listFollowingBoards') {
						responseData = await collectFollowingBoardsPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'getWebsites') {
						responseData = await collectWebsitesPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'listFollowingInterests') {
						responseData = await collectFollowingInterestsPages.call(this, requestOptions, i);
					} else if (resource === 'entityHistory' && operation === 'get') {
						responseData = await collectEntityHistoryPages.call(this, requestOptions, i);
					} else if (resource === 'userAccount' && operation === 'listLinkedBusinesses') {
						// listLinkedBusinesses returns a raw array (not {items, bookmark})
						const options: IHttpRequestOptions = {
							baseURL: PINTEREST_API_BASE_URL,
							json: true,
							...requestOptions,
						};
						try {
							responseData = (await this.helpers.httpRequestWithAuthentication.call(
								this,
								'pinterestOAuth2Api',
								options,
							)) as IDataObject[];
						} catch (error) {
							throw mapPinterestApiError(error, { itemIndex: i });
						}
					} else {
						const options: IHttpRequestOptions = {
							baseURL: PINTEREST_API_BASE_URL,
							json: true,
							...requestOptions,
						};

						try {
							responseData = await this.helpers.httpRequestWithAuthentication.call(
								this,
								'pinterestOAuth2Api',
								options,
							);
						} catch (error) {
							throw mapPinterestApiError(error, { itemIndex: i });
						}

						if (resource === 'media' && operation === 'get') {
							responseData = normalizeMediaUpload(responseData, this.getNode(), i);
						}

						if (resource === 'pin' && operation === 'removeProductTags') {
							responseData = normalizeProductTagRemovalResponse(responseData, this.getNode(), i);
						}

						// unverifyWebsite may return 204 with no body; treat as success with empty object
						if (resource === 'userAccount' && operation === 'unverifyWebsite') {
							responseData = responseData ?? {};
						}
					}
				}

				if (resource === 'mediaLibrary' && operation === 'delete') {
					responseData = normalizeMediaLibraryAssetDeletion(responseData, this.getNode(), i);
				}

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(responseData ?? {}),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					const executionData = this.helpers.constructExecutionMetaData(
						this.helpers.returnJsonArray({ error: (error as Error).message }),
						{ itemData: { item: i } },
					);
					returnData.push(...executionData);
					continue;
				}
				if (error instanceof NodeApiError || error instanceof NodeOperationError) {
					// Already mapped at the request boundary. Route the re-throw through the
					// mapper so the existing n8n error instance (API error details or local
					// operation error) is preserved without re-throwing the raw catch value.
					throw mapPinterestApiError(error, { itemIndex: i });
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}
		return [returnData];
	}
}
