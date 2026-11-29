import type { INodeProperties } from 'n8n-workflow';

const show = (operation: string) => ({ resource: ['adAccount'], operation: [operation] });
const adAccountOperations = [
	'get',
	'getAnalytics',
	'getMmmReport',
	'createMmmReport',
	'getAnalyticsReport',
	'createAnalyticsReport',
	'getConversionProductReport',
	'createConversionProductReport',
	'deleteSandboxData',
	'getTargetingAnalytics',
	'listTemplates',
	'createTemplateReport',
];

export const adAccountFields: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['adAccount'] } },
		options: [
			{
				name: 'Create Ad Account',
				value: 'create',
				description: 'Create an ad account',
				action: 'Create an ad account',
			},
			{
				name: 'Create Analytics Report Request',
				value: 'createAnalyticsReport',
				description: 'Create an asynchronous analytics report',
				action: 'Create an analytics report request',
			},
			{
				name: 'Create Conversion Product Report Request',
				value: 'createConversionProductReport',
				description: 'Create an asynchronous conversion product report',
				action: 'Create a conversion product report request',
			},
			{
				name: 'Create MMM Report Request',
				value: 'createMmmReport',
				description: 'Create an asynchronous MMM report',
				action: 'Create an MMM report request',
			},
			{
				name: 'Create Template-Based Analytics Report',
				value: 'createTemplateReport',
				description: 'Create an asynchronous report from a saved template',
				action: 'Create a template based report',
			},
			{
				name: 'Delete Sandbox Ad Account Data',
				value: 'deleteSandboxData',
				description: 'Delete a sandbox ad account and its child entities',
				action: 'Delete sandbox ad account data',
			},
			{
				name: 'Get Ad Account',
				value: 'get',
				description: 'Get an ad account',
				action: 'Get an ad account',
			},
			{
				name: 'Get Ad Account Analytics',
				value: 'getAnalytics',
				description: 'Get synchronous ad account analytics',
				action: 'Get ad account analytics',
			},
			{
				name: 'Get Ad Account Targeting Analytics',
				value: 'getTargetingAnalytics',
				description: 'Get analytics broken down by targeting type',
				action: 'Get ad account targeting analytics',
			},
			{
				name: 'Get Analytics Report',
				value: 'getAnalyticsReport',
				description: 'Get an asynchronous analytics report status or URL',
				action: 'Get an analytics report',
			},
			{
				name: 'Get Conversion Product Report',
				value: 'getConversionProductReport',
				description: 'Get a conversion product report status or URL',
				action: 'Get a conversion product report',
			},
			{
				name: 'Get MMM Report',
				value: 'getMmmReport',
				description: 'Get a Marketing Mix Modeling report status or URL',
				action: 'Get an MMM report',
			},
			{
				name: 'List Ad Accounts',
				value: 'list',
				description: 'List accessible ad accounts',
				action: 'List ad accounts',
			},
			{
				name: 'List Templates',
				value: 'listTemplates',
				description: 'List saved analytics report templates',
				action: 'List templates',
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
		displayOptions: { show: { resource: ['adAccount'], operation: adAccountOperations } },
		description: 'Numeric ID of the ad account (up to 18 digits)',
	},
	// ----------------------------------
	//      adAccount:list
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['adAccount'], operation: ['list', 'listTemplates'] } },
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 250 },
		default: 50,
		displayOptions: {
			show: { resource: ['adAccount'], operation: ['list', 'listTemplates'], returnAll: [false] },
		},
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
			{
				displayName: 'Include Shared Accounts',
				name: 'include_shared_accounts',
				type: 'boolean',
				default: true,
				description: 'Whether to include ad accounts shared through Business Access',
			},
		],
	},
	// ----------------------------------
	//      adAccount:create
	// ----------------------------------
	{
		displayName: 'Ad Account (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 8 },
		default: '{\n  "name": ""\n}',
		required: true,
		displayOptions: { show: show('create') },
		description:
			'Ad account properties such as name, country, currency, owner_user_id, and time_zone',
	},
	// ----------------------------------
	//      adAccount:getMmmReport
	// ----------------------------------
	{
		displayName: 'Report Token',
		name: 'token',
		type: 'string',
		typeOptions: { password: true },
		default: '',
		required: true,
		displayOptions: {
			show: {
				resource: ['adAccount'],
				operation: ['getMmmReport', 'getAnalyticsReport', 'getConversionProductReport'],
			},
		},
		description: 'Token returned by the corresponding report creation operation',
	},
	// ----------------------------------
	//      adAccount:createMmmReport
	// ----------------------------------
	{
		displayName: 'MMM Report Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 10 },
		default: '',
		required: true,
		displayOptions: { show: show('createMmmReport') },
		description:
			'Request object with required columns, end_date, granularity, level, report_name, start_date, and targeting_types',
	},
	// ----------------------------------
	//      adAccount:createAnalyticsReport
	// ----------------------------------
	{
		displayName: 'Analytics Report Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 10 },
		default: '',
		required: true,
		displayOptions: { show: show('createAnalyticsReport') },
		description:
			'Async report request including columns, level, dates, and granularity; supports the API request schema',
	},
	// ----------------------------------
	//      adAccount:createConversionProductReport
	// ----------------------------------
	{
		displayName: 'Conversion Product Report Request (JSON)',
		name: 'body',
		type: 'json',
		typeOptions: { rows: 10 },
		default: '',
		required: true,
		displayOptions: { show: show('createConversionProductReport') },
		description:
			'Request object with required columns, end_date, granularity, level, report_name, and start_date',
	},
	// ----------------------------------
	//      adAccount:getAnalytics
	// ----------------------------------
	{
		displayName: 'Start Date',
		name: 'start_date',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getAnalytics') },
		description: 'Metric report start date (UTC)',
	},
	{
		displayName: 'End Date',
		name: 'end_date',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getAnalytics') },
		description: 'Metric report end date (UTC)',
	},
	{
		displayName: 'Columns',
		name: 'columns',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('getAnalytics') },
		description: 'Comma-separated metric column names',
	},
	{
		displayName: 'Granularity',
		name: 'granularity',
		type: 'options',
		default: 'TOTAL',
		required: true,
		options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({ name: value, value })),
		displayOptions: { show: show('getAnalytics') },
		description: 'Time grouping for the requested metrics',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('getAnalytics') },
		options: [
			...['click_window_days', 'engagement_window_days', 'view_window_days'].map((name) => ({
				displayName: name.replace(/_/g, ' '),
				name,
				type: 'options' as const,
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: name === 'view_window_days' ? 1 : 30,
				description: `Attribution window in days for ${name.replace(/_/g, ' ')}`,
			})),
			{
				displayName: 'Conversion Report Time',
				name: 'conversion_report_time',
				type: 'options',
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
				type: 'options',
				options: [
					{ name: 'Pinterest Time Zone', value: 'PINTEREST_TIME_ZONE' },
					{ name: 'Ad Account Time Zone', value: 'AD_ACCOUNT_TIME_ZONE' },
				],
				default: 'PINTEREST_TIME_ZONE',
				description: 'Timezone used for reporting',
			},
		],
	},
	// ----------------------------------
	//      adAccount:getTargetingAnalytics
	// ----------------------------------
	...['start_date', 'end_date', 'columns', 'targeting_types'].map((name) => ({
		displayName: name.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()),
		name,
		type: 'string' as const,
		default: '',
		required: true,
		displayOptions: { show: show('getTargetingAnalytics') },
		description:
			name === 'columns'
				? 'Comma-separated metric column names'
				: name === 'targeting_types'
					? 'Comma-separated targeting breakdown types'
					: 'Metric report date in YYYY-MM-DD format (UTC)',
	})),
	{
		displayName: 'Granularity',
		name: 'granularity',
		type: 'options',
		default: 'TOTAL',
		required: true,
		options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({ name: value, value })),
		displayOptions: { show: show('getTargetingAnalytics') },
		description: 'Time grouping for the requested metrics',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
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
					{ name: 'Household', value: 'HOUSEHOLD' },
					{ name: 'Individual', value: 'INDIVIDUAL' },
				],
				default: [],
				description: 'Types of attribution for the conversion report (up to 2)',
			},
			{
				displayName: 'Click Window Days',
				name: 'click_window_days',
				type: 'options',
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: 30,
				description: 'Click attribution window',
			},
			{
				displayName: 'Conversion Report Time',
				name: 'conversion_report_time',
				type: 'options',
				options: [
					{ name: 'Time of Ad Action', value: 'TIME_OF_AD_ACTION' },
					{ name: 'Time of Conversion', value: 'TIME_OF_CONVERSION' },
				],
				default: 'TIME_OF_AD_ACTION',
				description: 'Date basis for conversion metrics',
			},
			{
				displayName: 'Engagement Window Days',
				name: 'engagement_window_days',
				type: 'options',
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: 30,
				description: 'Engagement attribution window',
			},
			{
				displayName: 'Reporting Timezone',
				name: 'reporting_timezone',
				type: 'options',
				options: [
					{ name: 'Pinterest Time Zone', value: 'PINTEREST_TIME_ZONE' },
					{ name: 'Ad Account Time Zone', value: 'AD_ACCOUNT_TIME_ZONE' },
				],
				default: 'PINTEREST_TIME_ZONE',
				description: 'Timezone used for reporting',
			},
			{
				displayName: 'View Window Days',
				name: 'view_window_days',
				type: 'options',
				options: [1, 7, 14, 30, 60].map((value) => ({ name: String(value), value })),
				default: 1,
				description: 'View attribution window',
			},
		],
	},
	// ----------------------------------
	//      adAccount:createTemplateReport
	// ----------------------------------
	{
		displayName: 'Template ID',
		name: 'templateId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: { show: show('createTemplateReport') },
		description: 'Numeric ID of the saved report template',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: show('createTemplateReport') },
		options: [
			{
				displayName: 'Start Date',
				name: 'start_date',
				type: 'string',
				default: '',
				description: 'Override the template report start date (YYYY-MM-DD)',
			},
			{
				displayName: 'End Date',
				name: 'end_date',
				type: 'string',
				default: '',
				description: 'Override the template report end date (YYYY-MM-DD)',
			},
			{
				displayName: 'Granularity',
				name: 'granularity',
				type: 'options',
				options: ['TOTAL', 'DAY', 'HOUR', 'WEEK', 'MONTH'].map((value) => ({
					name: value,
					value,
				})),
				default: 'TOTAL',
				description: 'Override the template report granularity',
			},
		],
	},
];
