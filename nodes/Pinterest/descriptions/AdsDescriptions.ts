import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string) => ({ resource: ['ads'], operation: [operation] });
const operations = [
	'createPreview',
	'list',
	'create',
	'update',
	'getAnalytics',
	'getTargetingAnalytics',
	'get',
	'createPreviewRecords',
	'getPreviewRecords',
	'deletePreviewRecords',
];

const analyticsOperations = ['getAnalytics', 'getTargetingAnalytics'];
const dateFields = (operation: string): INodeProperties[] =>
	(['start_date', 'end_date'] as const).map((name) => ({
		displayName: name === 'start_date' ? 'Start Date' : 'End Date',
		name,
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show(operation) },
		description: 'Metric report date in YYYY-MM-DD format (UTC)',
	}));

export const adsFields: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['ads'] } },
		options: [
			{
				name: 'Create Ad Preview',
				value: 'createPreview',
				description: 'Create a preview from a Pin, image, or catalog product group',
				action: 'Create an ad preview',
			},
			{
				name: 'Create Ad Preview Records',
				value: 'createPreviewRecords',
				description: 'Create shareable preview records for ad groups',
				action: 'Create ad preview records',
			},
			{
				name: 'Create Ads',
				value: 'create',
				description: 'Create ads in a batch',
				action: 'Create ads',
			},
			{
				name: 'Delete Ad Preview Records',
				value: 'deletePreviewRecords',
				description: 'Delete preview records for ad groups',
				action: 'Delete ad preview records',
			},
			{
				name: 'Get Ad',
				value: 'get',
				description: 'Get one ad',
				action: 'Get an ad',
			},
			{
				name: 'Get Ad Analytics',
				value: 'getAnalytics',
				description: 'Get metrics for ads',
				action: 'Get ad analytics',
			},
			{
				name: 'Get Ad Preview Records',
				value: 'getPreviewRecords',
				description: 'Fetch active preview records for ad groups',
				action: 'Get ad preview records',
			},
			{
				name: 'Get Targeting Analytics for Ads',
				value: 'getTargetingAnalytics',
				description: 'Break down ad metrics by targeting type',
				action: 'Get ad targeting analytics',
			},
			{
				name: 'List Ads',
				value: 'list',
				description: 'List ads with bookmark pagination',
				action: 'List ads',
			},
			{
				name: 'Update Ads',
				value: 'update',
				description: 'Update ads in a batch',
				action: 'Update ads',
			},
		],
		default: 'list',
	},
	{
		displayName: 'Ad Account ID',
		name: 'adAccountId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: { resource: ['ads'], operation: operations } },
		description: 'Numeric ID of the ad account (up to 18 digits)',
	},
	// ----------------------------------
	//           ads:createPreview
	// ----------------------------------
	{
		displayName: 'Ad Preview Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 8 },
		default: '{\n  "pin_id": ""\n}',
		required: true,
		displayOptions: { show: show('createPreview') },
		description: 'Pin preview: pin_id. Image preview: image_url and title. Catalog preview: catalog_product_group_id and a SHOPPING or CAROUSEL creative_type. Collection previews are not supported.',
	},
	// ----------------------------------
	//              ads:list
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: show('list') },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: { show: { resource: ['ads'], operation: ['list'], returnAll: [false] } },
		description: 'Max number of results to return',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('list') },
		options: [
			...['ad_ids', 'ad_group_ids', 'campaign_ids'].map((name) => ({
				displayName: name.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
				name,
				type: 'string' as const,
				default: '',
				description:
					name === 'ad_group_ids'
						? 'Comma-separated numeric IDs (up to 250); use only one ID filter. This beta filter is not available to all users.'
						: 'Comma-separated numeric IDs (up to 250); use only one ID filter',
			})),
			{
				displayName: 'Entity Statuses',
				name: 'entity_statuses',
				type: 'multiOptions',
				options: ['ACTIVE', 'PAUSED', 'ARCHIVED', 'DRAFT', 'DELETED_DRAFT'].map((value) => ({
					name: value,
					value,
				})),
				default: [],
				description: 'Filter by ad status',
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: ['ASCENDING', 'DESCENDING'].map((value) => ({ name: value, value })),
				default: 'ASCENDING',
				description: 'Sort by ad ID',
			},
		],
	},
	// ----------------------------------
	//              ads:create
	// ----------------------------------
	{
		displayName: 'Ads (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default:
			'[\n  {\n    "ad_group_id": "",\n    "creative_type": "REGULAR",\n    "pin_id": ""\n  }\n]',
		required: true,
		displayOptions: { show: show('create') },
		description:
			'Array of 1 to 30 ad objects; each create item requires ad_group_id, creative_type, and pin_id',
	},
	// ----------------------------------
	//              ads:update
	// ----------------------------------
	{
		displayName: 'Ad Updates (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 12 },
		default: '[\n  {\n    "id": "",\n    "status": "PAUSED"\n  }\n]',
		required: true,
		displayOptions: { show: show('update') },
		description: 'Array of 1 to 30 ad update objects; every item requires a numeric ID',
	},
	// ----------------------------------
	//                ads:get
	// ----------------------------------
	{
		displayName: 'Ad ID',
		name: 'adId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('get') },
		description: 'Numeric ad ID (up to 18 digits)',
	},
	// ----------------------------------
	//          ads:getAnalytics
	// ----------------------------------
	...analyticsOperations.flatMap((operation): INodeProperties[] => [
		...dateFields(operation),
		{
			displayName: 'Columns',
			name: 'columns',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Comma-separated metric columns',
		},
		{
			displayName: 'Granularity',
			name: 'granularity',
			type: 'options' as const,
			options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({ name: value, value })),
			default: 'TOTAL',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Time grouping for the metrics; HOUR has a 3 day maximum range',
		},
		{
			displayName: 'Additional Fields',
			name: 'additionalFields',
			type: 'collection' as const,
			placeholder: 'Add Field',
			default: {},
			displayOptions: { show: show(operation) },
			options: [
				...['click_window_days', 'engagement_window_days', 'view_window_days'].map((name) => ({
					displayName: name.replace(/_/g, ' '),
					name,
					type: 'options' as const,
					options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
					default: name === 'view_window_days' ? 1 : 30,
					description: 'Conversion attribution window in days',
				})),
				{
					displayName: 'Conversion Report Time',
					name: 'conversion_report_time',
					type: 'options' as const,
					options: [
						{ name: 'Time of Ad Action', value: 'TIME_OF_AD_ACTION' },
						{ name: 'Time of Conversion', value: 'TIME_OF_CONVERSION' },
					],
					default: 'TIME_OF_AD_ACTION',
					description: 'Date basis for conversion metrics',
				},
				{
					displayName: 'Reporting Timezone',
					name: 'reporting_timezone',
					type: 'options' as const,
					options: [
						{ name: 'Pinterest Time Zone', value: 'PINTEREST_TIME_ZONE' },
						{ name: 'Ad Account Time Zone', value: 'AD_ACCOUNT_TIME_ZONE' },
					],
					default: 'PINTEREST_TIME_ZONE',
					description: 'Timezone used for reporting',
				},
			],
		},
	]),
	{
		displayName: 'Ad IDs',
		name: 'ad_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getAnalytics') },
		description: 'Comma-separated ad IDs (1 to 250), or use Campaign IDs with Pin IDs instead',
	},
	{
		displayName: 'Campaign IDs',
		name: 'campaign_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getAnalytics') },
		description:
			'Comma-separated campaign IDs (1 to 250), required with Pin IDs when Ad IDs are empty',
	},
	{
		displayName: 'Pin IDs',
		name: 'pin_ids',
		type: 'string',
		default: '',
		displayOptions: { show: show('getAnalytics') },
		description:
			'Comma-separated Pin IDs (1 to 100), required with Campaign IDs when Ad IDs are empty',
	},
	{
		displayName: 'Ad IDs',
		name: 'ad_ids',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description: 'Comma-separated ad IDs (1 to 250)',
	},
	{
		displayName: 'Targeting Types',
		name: 'targeting_types',
		type: 'multiOptions',
		options: [
			'KEYWORD',
			'APPTYPE',
			'GENDER',
			'LOCATION',
			'PLACEMENT',
			'COUNTRY',
			'TARGETED_INTEREST',
			'PINNER_INTEREST',
			'AUDIENCE_INCLUDE',
			'GEO',
			'AGE_BUCKET',
			'REGION',
			'AGE_BUCKET_AND_GENDER',
			'CREATIVE_ENHANCEMENTS',
		].map((value) => ({ name: value, value })),
		default: [],
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description: 'Targeting breakdowns to include (up to 14)',
	},
	{
		displayName: 'Additional Targeting Options',
		name: 'targetingOptions',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('getTargetingAnalytics') },
		options: [
			{
				displayName: 'Attribution Types',
				name: 'attribution_types',
				type: 'multiOptions',
				options: [
					{ name: 'Individual', value: 'INDIVIDUAL' },
					{ name: 'Household', value: 'HOUSEHOLD' },
				],
				default: [],
				description: 'Attribution types (up to 2)',
			},
			{
				displayName: 'Sort Ascending',
				name: 'sort_ascending',
				type: 'boolean',
				default: true,
				description: 'Whether to sort targeting analytics in ascending order',
			},
			{
				displayName: 'Sort Columns',
				name: 'sort_columns',
				type: 'string',
				default: '',
				description: 'Comma-separated columns used to sort results (up to 2)',
			},
		],
	},
	// ----------------------------------
	//       ads:createPreviewRecords
	// ----------------------------------
	{
		displayName: 'Ad Group Preview Records (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 8 },
		default: '[\n  {\n    "ad_group_id": ""\n  }\n]',
		required: true,
		displayOptions: { show: show('createPreviewRecords') },
		description:
			'Array of 1 to 100 objects with ad_group_id. An optional expires_at is passed through as supplied; Pinterest documentation shows it in an API reference request example and describes it as response metadata in the guide.',
	},
	// ----------------------------------
	//   ads:getPreviewRecords/deletePreviewRecords
	// ----------------------------------
	...['getPreviewRecords', 'deletePreviewRecords'].map(
		(operation): INodeProperties => ({
			displayName: 'Ad Group IDs',
			name: 'ad_group_ids',
			type: 'string' as const,
			default: '',
			required: true,
			displayOptions: { show: show(operation) },
			description: 'Comma-separated ad group IDs (1 to 250)',
		}),
	),
];
