 <p align="center">
  <img src="n8n-logo-black-accent.svg" width="200" alt="n8n" />
</p>

<h1 align="center">n8n-nodes-pinterest</h1>

<p align="center">
  A community-built <a href="https://www.pinterest.com/">Pinterest</a> integration for <a href="https://n8n.io/">n8n</a>.
</p>

<p align="center">
  <i>Automate Pinterest workflows, from content management to analytics.</i>
</p>

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

**@sinehypernova-0718/n8n-nodes-pinterest** brings Pinterest API operations into n8n workflows, letting you work with Pinterest resources through the workflow editor instead of manually constructing API requests.

## ✨ Features

- **Pinterest API v5 integration** — interact with supported Pinterest resources directly from n8n workflows.
- **OAuth2 authentication** — authorize API requests using Pinterest OAuth2 credentials.
- **Native n8n interface** — select resources, operations, and parameters through the workflow editor.
- **Pin management** — create, retrieve, list, update, delete, and save Pins, and manage product-tag associations.
- **Board management** — create, retrieve, list, update, and delete boards and board sections, and retrieve Pins associated with boards.
- **Pin analytics** — retrieve supported analytics metrics over specified date ranges.
- **Media uploads** — register, transfer, and track video Pin media and Media Library image/video uploads, with optional processing polling.
- **User account management** — retrieve account details and analytics, manage following relationships, and claim or verify websites.
- **Ad entity history** — inspect the change history of ad entities for an ad account.
- **A/B test management** — list, create, retrieve, and update ad account A/B tests, including experiment campaign associations.
- **Campaign management and reporting** — list, create, retrieve, and update campaigns; request campaign delivery estimates and campaign, targeting, and promoted Pin analytics.
- **Pagination support** — retrieve paginated results where supported by the relevant operation.

## 📁 Repository Structure

Media Library adds `descriptions/MediaLibraryDescriptions.ts` and the five operation builders under `requests/mediaLibrary/`.

```text
n8n-nodes-pinterest/
├── credentials/
│   └── PinterestOAuth2Api.credentials.ts
├── nodes/
│   └── Pinterest/
│       ├── constants.ts
│       ├── descriptions/
│       │   ├── BoardDescriptions.ts
│       │   ├── EntityHistoryDescriptions.ts
│       │   ├── MediaDescriptions.ts
│       │   ├── PinDescriptions.ts
│       │   ├── UserAccountDescriptions.ts
│       │   └── index.ts
│       ├── requests/
│       │   ├── board/
│       │   │   ├── <operation>.ts
│       │   │   └── index.ts
│       │   ├── entityHistory/
│       │   │   ├── <operation>.ts
│       │   │   └── index.ts
│       │   ├── media/
│       │   │   ├── <operation>.ts
│       │   │   ├── multipart.ts
│       │   │   ├── normalize.ts
│       │   │   ├── validateUploadUrl.ts
│       │   │   └── index.ts
│       │   ├── pin/
│       │   │   ├── <operation>.ts
│       │   │   └── index.ts
│       │   ├── userAccount/
│       │   │   ├── <operation>.ts
│       │   │   └── index.ts
│       │   └── index.ts
│       └── Pinterest.node.ts
├── package.json
├── README.md
└── LICENSE.md
```

### Architecture

- **`credentials/`** — defines the Pinterest OAuth2 credentials used to authenticate requests.
- **`constants.ts`** — defines shared Pinterest API configuration, such as the API base URL.
- **`descriptions/`** — contains resource and operation definitions displayed in the n8n editor. Its `index.ts` explicitly exports the descriptions consumed by the main node.
- **`requests/board/`** — contains request builders for Pinterest Board operations.
- **`requests/entityHistory/`** — contains request builders for the Pinterest Entity History operations.
- **`requests/media/`** — contains the Media request builders plus the multipart encoder, upload URL validation, and response normalization used by the video upload flow.
- **`requests/pin/`** — contains request builders for Pinterest Pin operations.
- **`requests/userAccount/`** — contains request builders for Pinterest User Account operations, including account details, analytics, following relationships, and website verification.
- **`requests/<resource>/<operation>.ts`** — keeps individual API request builders in separate operation-specific modules, such as `create.ts`, `get.ts`, `list.ts`, and `update.ts`.
- **Resource `index.ts` files** — explicitly export the request builders belonging to each resource.
- **`requests/index.ts`** — re-exports the resource-level barrels, providing a single import entry point for request modules.
- **`Pinterest.node.ts`** — defines the n8n node and coordinates operation execution, authenticated API requests, media storage transfers, pagination, and error handling.

- **Media Library** — defined in `descriptions/MediaLibraryDescriptions.ts` with the five business-scoped request builders in `requests/mediaLibrary/`.

The architecture separates editor-facing configuration from API request construction and execution. Resource descriptions define the available operations and parameters, while request modules build operation-specific requests. The main node remains responsible for invoking authenticated HTTP requests through n8n's credential-aware helpers, transferring media files to the storage URL returned by Pinterest, and handling execution results.

Explicit exports keep imports predictable and avoid unnecessary wildcard exports. The resource-specific modules remain independent, while the barrel files provide convenient entry points without introducing another execution layer.

Additional resources can follow the same structure, with their own descriptions and operation-specific request modules. This allows the integration to expand without requiring a redesign of the existing architecture.

## 📦 Installation

Install the package through your n8n instance using the community node installation interface.

1. Open your n8n instance.
2. Navigate to **Settings → Community Nodes**.
3. Select **Install**.
4. Enter the package name `@sinehypernova-0718/n8n-nodes-pinterest`.
5. Review and accept the installation confirmation.
6. Once installation completes, open a workflow and search for the Pinterest node.

For detailed instructions, see the [n8n community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

> **Note:** The package name entered during installation must match the name under which this project is published to npm (`@sinehypernova-0718/n8n-nodes-pinterest`). Community node installation availability also depends on your n8n deployment configuration and administrator policies.

## ⚙️ Operations

The Pinterest node exposes supported Pinterest API operations through n8n's resource and operation selectors. The available operations and parameters depend on the installed package version.

### Pins

The Pin resource supports operations for managing Pins and retrieving their associated information.

| Operation                  | Description                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Add Product Tags           | Add product Pins as tags to a hero Pin.                                                                        |
| Create                     | Create a Pin using the supported Pinterest API parameters.                                                     |
| Get                        | Retrieve an individual Pin by its ID.                                                                          |
| Get Multiple Pin Analytics | Retrieve analytics for multiple Pins in a batch request, using the supported analytics metrics and date range. |
| List                       | List Pins with supported filters and pagination.                                                               |
| List Product Tags          | List the product-tag associations on a hero Pin.                                                               |
| Update                     | Update supported fields of an existing Pin.                                                                    |
| Delete                     | Delete a Pin by its ID.                                                                                        |
| Remove Product Tags        | Remove product-tag associations from a hero Pin without deleting Pins or products.                             |
| Save                       | Save a Pin to a board.                                                                                         |
| Get Analytics              | Retrieve analytics for a Pin using supported metrics and date parameters.                                      |

**Product tags** attach product Pins to a hero Pin. **Add Product Tags** and **Remove Product Tags** each accept a hero Pin ID and a comma-separated list of 1–24 product Pin IDs per request. These inputs are Pin IDs, not catalog item IDs. For Add Product Tags, Pinterest rejects duplicate `pin_id` values and applies eligibility checks; if any product Pin is ineligible, the entire request fails (all-or-nothing). Adding a Pin that is already tagged is a no-op success. **List Product Tags** returns the Pin IDs currently tagged to the hero Pin, or an empty array if there are none, and is not paginated. **Remove Product Tags** removes only the tag associations and returns HTTP 204 with no response body on success. Removing a tag that is not present is a no-op success. It does not delete the hero Pin, the product Pins, or any catalog products.

Pinterest documents these `IneligibleProductTagReason` values for Add Product Tags: `PIN_MISSING`, `PIN_IS_PRIVATE`, `PRODUCT_METADATA_MISSING`, `PIN_NOT_FROM_VERIFIED_DOMAIN`, and `PIN_NOT_FROM_SAME_USER_AS_HERO_PIN`. A failed eligibility check returns HTTP 400 with the affected `pin_id` and its `error_message`.

### Board

| Operation                  | Description                    |
| -------------------------- | ------------------------------ |
| Create                     | Create a new board.            |
| Create Board Section       | Create a new board section.    |
| Delete                     | Delete a single board.         |
| Delete Board Section       | Delete a single board section. |
| Get                        | Get a single board.            |
| List                       | List boards.                   |
| List Board Sections        | List sections of a board.      |
| List Pins                  | List Pins on a board.          |
| List Pins on Board Section | List Pins on a board section.  |
| Update                     | Update a single board.         |
| Update Board Section       | Update a single board section. |

### Media

The Media resource supports Pinterest media registration, upload, and status endpoints for video Pins and Media Library assets.

| Operation    | Description                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------------- |
| Get Upload   | Retrieve the status of a media upload by its numeric media ID.                                  |
| List Uploads | List media uploads with bookmark pagination.                                                    |
| Upload Media | Register media, transfer a file to Pinterest media storage, and optionally wait for processing. |

**Upload Media** reads a file from an n8n binary property. Select **Video Pin** for MP4/M4V/MOV files, **Media Library Video** for MP4/M4V/MOV files, or **Media Library Image** for JPG/JPEG/PNG files. Files are capped at 512 MB. The node registers the matching Pinterest `media_type`, uploads directly to Pinterest media storage, and checks the upload status. When **Wait for Processing** is enabled, it polls until processing succeeds, fails, or the configured timeout is reached. The upload URL and temporary upload credentials are never included in node output or error messages.

Uploading a video does not create a Pin by itself. Use its returned `media_id` with the Pin resource to create a video Pin. Register **Media Library Video** or **Media Library Image** media to create a Media Library asset instead.

### Media Library

The Media Library resource manages reusable business-owned advertising creatives. Assets are not Pins. Create assets from media that has been registered, uploaded, and processed using **Upload Media** with **Media Library Video** or **Media Library Image** selected. The resulting `media_id` is accepted by **Create Asset(s)**.

| Operation       | Description                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Get All Assets  | List assets with filters and pagination.                                                                                       |
| Create Asset(s) | Create 1–100 assets from uploaded media using a JSON array of `{ "media_id", "name", "tags"? }` objects.                       |
| Edit Asset(s)   | Rename or retag 1–100 assets using a JSON array of `{ "asset_id", "name"?, "tags"? }` objects. Use `"tags": []` to clear tags. |
| Remove Asset(s) | Delete 1–100 assets by their comma-separated numeric IDs.                                                                      |
| Get an Asset    | Retrieve one asset by business ID and asset ID.                                                                                |

Get All Assets supports Pinterest's name, ID, type, promotion, creation-date, tag, and sort filters. Names, IDs, and tags accept comma-separated values, so filter values containing commas cannot be represented. Pagination follows Pinterest's `pagination_token` automatically; the final token is not exposed for manual paging. Create and edit accept JSON arrays or expressions that evaluate to arrays. Bulk responses can report partial failures with HTTP 200; inspect `status`, counts, and per-asset results. These endpoints require `ads:read` for reads and `ads:write` for create, edit, and remove; they are not available in Pinterest's API Sandbox.

### A/B Test

The A/B Test resource lists and manages advertiser experiments. Listing supports bookmark pagination with **Return All** and **Limit** (1–250, default 50). Create and update accept JSON batch arrays; create items require a `name` and can associate experiment campaigns through each version's `campaign_ids`, while update items require an `id`. Get returns an AB test with its experiment campaign association data. These endpoints require `ads:read` for list/get and `ads:write` for create/update, and Pinterest marks them unavailable in the API Sandbox.

| Operation      | Description                                                      |
| -------------- | ---------------------------------------------------------------- |
| Create AB Test | Create AB test batch items and associate experiment campaigns.   |
| Get AB Test    | Retrieve one AB test and its experiment campaign associations.   |
| List AB Tests  | List AB tests for an ad account with bookmark pagination.        |
| Update AB Test | Update AB test batch items and experiment campaign associations. |

**Create AB Test** and **Update AB Test** accept batch arrays and return per-item `{ data, exceptions }` results. Pinterest can partially succeed a batch — HTTP 200 does not mean every item succeeded — so callers should inspect each item's `exceptions` (and `error_code`) to distinguish blocking validation failures from non-blocking warnings. `validate_only=true` validates without persisting anything, returning the same envelope with placeholder item fields on success.

### Ad Account

The Ad Account resource lists, creates, and retrieves ad accounts; returns synchronous account and targeting analytics; manages asynchronous MMM, analytics, and conversion product report requests; lists saved report templates; and starts template-based reports. Ad account and template listing support bookmark pagination. Report creation returns the report token; use the matching **Get** operation with that token to check report status and obtain its download URL when ready. Pinterest report download URLs expire, so retrieve completed reports promptly.

Deleting Sandbox ad account data is available only with a Pinterest Sandbox ID and Sandbox credential. It permanently deletes that sandbox account and its child campaigns, ad groups, and ads. The operation returns an empty success response.

### Campaign

The Campaign resource manages campaigns for an ad account and provides synchronous campaign reporting. Campaign list results support bookmark pagination. Create and update accept batches of 1 to 30 campaign objects and return Pinterest's per-item result records, including any partial failures. **Get Campaign Analytics** and **Get Targeting Analytics for Campaigns** require campaign IDs, date ranges, metric columns, and granularity. **Get Pins Analytics** uses Pinterest's ads analytics endpoint and requires either Ad IDs or both Campaign IDs and Pin IDs. Synchronous analytics are subject to Pinterest's date range limits (90 days for most granularities; HOUR supports a three-day range and only recent data).

**Get Campaign Delivery Estimates** accepts exactly one campaign planning object in a JSON array. Pinterest currently marks this endpoint beta, says it is unavailable to all apps, and disables it in Sandbox. Campaign budgets are expressed in advertiser microcurrency (one currency unit equals 1,000,000 microcurrency units).

| Operation                      | Description                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| List Campaigns                 | List campaigns for an ad account with bookmark pagination.                                            |
| Create Campaigns               | Create 1–30 campaigns in a batch.                                                                     |
| Update Campaigns               | Update 1–30 campaigns in a batch.                                                                     |
| Get Campaign                   | Retrieve one campaign.                                                                                |
| Get Campaign Analytics         | Get campaign metrics for one or more campaigns.                                                       |
| Get Campaign Delivery Estimates| Get delivery estimates for a campaign (beta, not available to all apps, disabled in Sandbox).         |
| Get Targeting Analytics for Campaigns | Break down campaign analytics by targeting type.                                         |
| Get Pins Analytics             | Get promoted Pin analytics for ads, campaigns, or pins.                                               |

### Ad Groups

The Ad Groups resource manages ad groups in an ad account, returns synchronous analytics and audience sizing, and supports Pinterest's dynamic titles review flow. List Ad Groups and List Ad Groups by Promotion IDs support bookmark pagination. The ad_group_ids filter for List Ad Groups is in beta and is not available to all users. Create and Update accept batches of 1 to 30 objects; batch results may contain item-level exceptions.

Dynamic titles endpoints return presigned S3 URLs. **Get Dynamic Titles Upload URL** returns both `upload_url` and `request_id`; upload the review CSV to that URL before using **Process Dynamic Titles CSV** with the request ID. **Get Dynamic Titles CSV Download URL** returns the download URL when a review CSV is available. These dynamic titles endpoints are disabled in Pinterest Sandbox.

| Operation                             | Description                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| List Ad Groups                        | List ad groups with optional campaign, ad group, status, and pagination filters. |
| Create Ad Groups                      | Create 1–30 ad groups in a batch.                                                |
| Update Ad Groups                      | Update 1–30 ad groups in a batch.                                                |
| Get Ad Group                          | Retrieve one ad group.                                                           |
| Get Ad Group Analytics                | Retrieve metrics for one or more ad groups.                                      |
| Get Targeting Analytics for Ad Groups | Break down ad group metrics by targeting type.                                   |
| Get Audience Sizing                   | Estimate potential monthly audience size from targeting criteria.                |
| Process Dynamic Titles CSV            | Validate and process an uploaded dynamic titles review CSV.                      |
| Get Dynamic Titles CSV Download URL   | Get the presigned URL for the generated review CSV.                              |
| Get Dynamic Titles Status             | Check title generation and review counts.                                        |
| Get Dynamic Titles Upload URL         | Get a presigned CSV upload URL and request ID.                                   |
| Get Bid Floors                        | Retrieve bid floors for a campaign configuration.                                |
| List Ad Groups by Promotion IDs       | List ad groups associated with promotion IDs with bookmark pagination.           |

### Ads

The Ads resource manages ad entities, returns synchronous ad analytics, and provides ad preview endpoints. Create Ad Preview can use an existing Pin, an image, or a catalog product group; its catalog preview types are SHOPPING and CAROUSEL, and this endpoint does not support Collection previews. Create Ad Preview Records works from ad groups and supports shareable previews for ad and product group promotions, including Collection ads. The ad_group_ids filter for List Ads is in beta and is not available to all users. Preview record operations create, list, or delete shareable previews for ad groups.

| Operation                       | Description                                                               |
| ------------------------------- | ------------------------------------------------------------------------- |
| Create Ad Preview               | Create a preview from a Pin, image, or catalog product group.             |
| Create Ad Preview Records       | Create shareable preview records for ad groups.                           |
| Create Ads                      | Create 1–30 ads in a batch.                                               |
| Delete Ad Preview Records       | Delete preview records for ad groups.                                     |
| Get Ad                          | Retrieve one ad.                                                          |
| Get Ad Analytics                | Retrieve metrics for ads or campaign and Pin pairs.                       |
| Get Ad Preview Records          | Retrieve active preview records for ad groups.                            |
| Get Targeting Analytics for Ads | Break down ad analytics by targeting type.                                |
| List Ads                        | List ads with optional filters and bookmark pagination.                   |
| Update Ads                      | Update 1–30 ads in a batch.                                               |

### User Account

The User Account resource covers the authenticated Pinterest account: its details, its analytics, its social graph, and the websites it has claimed.

| Operation                     | Description                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------ |
| Follow User                   | Follow another user by username (beta — requires app approval from Pinterest). |
| Get                           | Retrieve account information for the authenticated user.                       |
| Get Analytics                 | Retrieve analytics for the authenticated user account.                         |
| Get Top Pins Analytics        | Retrieve analytics for the authenticated user's top Pins.                      |
| Get Top Video Pins Analytics  | Retrieve analytics for the authenticated user's top video Pins.                |
| Get Website Verification Code | Retrieve the verification code used to claim a website.                        |
| Get Websites                  | List websites associated with the authenticated user, claimed or not.          |
| List Followers                | List the users who follow the authenticated user.                              |
| List Following                | List the users the authenticated user follows.                                 |
| List Following Boards         | List the boards the authenticated user follows.                                |
| List Following Interests      | List the interests the authenticated user follows.                             |
| List Linked Businesses        | List the business accounts linked to the authenticated user.                   |
| Unverify Website              | Remove verification from one of the authenticated user's websites.             |
| Verify Website                | Verify a website as the signed-in user.                                        |

**Get Analytics** and **Get Top Pins Analytics** accept a **Start Date** and **End Date** in `YYYY-MM-DD` format. The start date cannot be more than 90 days before today, and the end date must be on or after the start date. **Get Top Pins Analytics** and **Get Top Video Pins Analytics** additionally require a **Sort By** value, and both accept a **Number of Pins** between 1 and 50 and a **Created in Last 30 Days Only** option, which Pinterest only accepts as the value 30. The user account analytics endpoints expose their own filter set — **From Claimed Content**, **Pin Format**, **App Types**, **Content Type**, **Source**, **Metric Types**, and **Split Field** — which differs from the Pin analytics filters. The **Split Field** options for user account analytics are `No Split`, `App Type`, `Owned Content`, `Pin Format`, and `Source`.

**Verify Website** requires a website and a **Verification Method** (`FILENAME`, `METATAG`, or `DNSTXT`). **Unverify Website** removes verification for a given website and succeeds whether Pinterest answers with an empty body or a status payload.

**Follow User**, **List Following Interests**, and any other operation taking a **Username** reject values made up entirely of digits, because Pinterest usernames are never numeric. **List Following** and **List Following Interests** additionally accept **Explicit Following Only**, and **List Following** accepts a **Feed Type** filter.

The **List Followers**, **List Following**, **List Following Boards**, **List Following Interests**, and **Get Websites** operations follow Pinterest's pagination bookmarks and support **Return All** and **Limit** (1–250, default 50). **List Linked Businesses** returns Pinterest's raw array response and is not paginated.

### Entity History

The Entity History resource covers Pinterest's ad entity change history endpoint.

| Operation | Description                                              |
| --------- | -------------------------------------------------------- |
| Get       | Get the change history of ad entities for an ad account. |

**Get** calls `GET /ad_accounts/entity_history`. It requires an **Ad Account ID** (digits only, up to 18 characters), an **Entity ID**, a **Start Time**, and an **End Time**, both Unix timestamps in seconds covering the inclusive range to inspect. The **Order** option is either `Ascending` (`ASCENDING`) or `Descending` (`DESCENDING`) and defaults to ascending (oldest-first). The optional **Entity IDs** and **Field Filters** values accept comma-separated lists, while **Advertiser ID** returns the history of every entity belonging to that advertiser and **User ID Filter** restricts the results to changes initiated by a single user.

Pinterest marks `entity_id` as a required parameter of the endpoint, so an **Entity ID** is always sent. **Advertiser ID** is an independent, optional parameter that widens the result set to every entity of that advertiser — it does not replace the **Entity ID**, and there is no advertiser-only request mode.

The endpoint follows Pinterest's pagination bookmarks and supports **Return All** and **Limit** (1–250, default 50). Each returned item contains the change timestamp, the changed fields with their old and new values, the changed entity, the operation that caused the change, and the user who initiated it.

> **Note:** The endpoint is a closed beta that requires app approval from Pinterest, requires the `ads:read` scope, and is not available in the Pinterest API Sandbox.

### Pagination and identifiers

The **List** operation for Pins supports **Return All** and **Limit**. The board listing operations (List, List Pins, List Board Sections, and List Pins on Board Section) follow Pinterest's pagination bookmarks and return all pages. **List Uploads** follows bookmark pagination and supports **Return All** and **Limit**. Pin, board, board section, and media IDs are numeric identifiers; operations that look up a resource by ID expect digits only.

Operation parameters, filters, pagination behavior, and available analytics metrics vary by endpoint. Refer to the operation descriptions in the n8n editor and the [Pinterest API v5 documentation](https://developers.pinterest.com/docs/api/v5/) for endpoint-specific requirements.

This list describes the resources currently implemented in the integration. Additional resources and operations can be introduced in future releases.

## 🔐 Credentials

The Pinterest node uses OAuth2 authentication to make authorized requests to the Pinterest API v5.

### Prerequisites

Before configuring the credentials, you need:

- A Pinterest account.
- A developer application registered through the [Pinterest Developers Portal](https://developers.pinterest.com/).
- The client ID and client secret issued for your application.
- Appropriate API access and permissions for the operations you intend to use.

Pinterest controls application access and approval. Registering a developer application does not automatically grant unrestricted access to every API endpoint.

### Configure OAuth2 credentials

Create a Pinterest OAuth2 API credential in n8n and supply the values required by the credential configuration.

| Setting           | Value                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Grant type        | Authorization Code                                                                                                             |
| Authorization URL | `https://www.pinterest.com/oauth/`                                                                                             |
| Access token URL  | `https://api.pinterest.com/v5/oauth/token`                                                                                     |
| Client ID         | The client ID issued for your Pinterest application                                                                            |
| Client secret     | The client secret issued for your Pinterest application                                                                        |
| Scopes            | `ads:read`, `ads:write`, `user_accounts:read`, `user_accounts:write`, `boards:read`, `boards:write`, `pins:read`, `pins:write` |

Entity History and Media Library reads use `ads:read`; Media Library writes use `ads:write`. Both scopes are requested by default. Existing OAuth connections must be re-authorized to grant the newly requested `ads:write` scope before using Media Library write operations. Make sure the scopes are also granted to your Pinterest application.

Configure the OAuth redirect URL using the callback URL supplied by n8n. Register that URL with your Pinterest application wherever required by Pinterest's developer configuration.

Save the credential and use n8n's authorization flow to connect your Pinterest account. Once authorization succeeds, select the credential in the Pinterest node.

### Permissions and access

The configured scopes cover the board, Pin, media upload, product-tag, Media Library, and user account operations used by the current implementation. The `user_accounts:read` scope supports the credential check against the `GET /v5/user_account` endpoint and the read operations of the User Account resource, while `user_accounts:write` covers the write operations such as website verification and following a user. The Media Library and Entity History operations use `ads:read`; Media Library writes also use `ads:write`. Existing OAuth connections need re-authorization after this scope was added. Individual operations may still require specific permissions, resource access, or additional API eligibility.

Pin analytics availability and supported metrics are subject to Pinterest's API requirements. Application approval status, access restrictions, and Pinterest-side changes can affect whether an operation succeeds.

Keep your client secret and access tokens private. Never commit credentials to the repository or include tokens in issue reports, screenshots, or logs.

## 🧩 Compatibility

This package is designed for n8n's community node ecosystem and uses the n8n node API.

- **Integration type:** n8n community node.
- **Implementation language:** TypeScript.
- **API:** Pinterest API v5.
- **Authentication:** OAuth2.
- **Package distribution:** npm — published by GitHub Actions with npm provenance.
- **Development package manager:** pnpm — pinned through the `packageManager` field in `package.json` and `pnpm-lock.yaml`.

The package declares its n8n node metadata and entry points in `package.json`. Compatibility depends on the n8n version, the available `n8n-workflow` APIs, and the package's dependencies.

Refer to the repository's package metadata and release notes when evaluating compatibility with a particular n8n version.

The `0.1.x` releases are pre-1.0 releases. Operation coverage and compatibility may evolve as the integration develops.

## 🛠️ Development

### Requirements

- **[Node.js](https://nodejs.org/)** (v22 or higher) and **pnpm**
- **[git](https://git-scm.com/downloads)**
- **[Corepack](https://nodejs.org/api/corepack.html)** (optional) — pnpm 12.4.2 is pinned in `package.json` via the `packageManager` field

```bash
corepack enable
pnpm install
```

### Available scripts

| Script                   | Description                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `pnpm run dev`           | Start n8n with the Pinterest node and watch for changes.                                          |
| `pnpm run build`         | Compile TypeScript to JavaScript for production.                                                  |
| `pnpm run build:watch`   | Build in watch mode.                                                                              |
| `pnpm run lint`          | Check code for errors and style issues.                                                           |
| `pnpm run lint:fix`      | Automatically fix lint issues where possible.                                                     |
| `pnpm run release:local` | Create a local release: bump the version, update the changelog, commit, tag (`vX.Y.Z`), and push. |
| `pnpm run release`       | The GitHub Actions publish entry point; builds and publishes to npm with provenance.              |

> **Note:** Use `pnpm run release:local` to create and push a release tag. The repository's `.release-it.json` configures the `master` branch, the `vX.Y.Z` tag format, and changelog generation.

### Release process

Releases are published by GitHub Actions, never from a local machine, so every published version carries an npm provenance attestation (required by n8n for verified community nodes).

1. Make sure `master` is up to date and the working tree is clean.
2. Run `pnpm run release:local`. It lints, builds, prompts for a version bump, updates `CHANGELOG.md`, commits, creates a `vX.Y.Z` tag, and pushes it.
3. The tag push triggers `.github/workflows/publish.yml`, which checks out the tag, verifies it matches `package.json`, checks whether the version is already on npm, and publishes it with provenance.

> **Note:** release-it also creates a GitHub release and needs a `GITHUB_TOKEN` with `repo` scope (for example, `export GITHUB_TOKEN=$(gh auth token)`). Without it, release-it opens the GitHub release page in a browser.

### Required repository configuration

- A repository secret named `NPM_TOKEN` holding an npm granular access token with **read and write** publish permission for `@sinehypernova-0718/n8n-nodes-pinterest`.
- The default branch must be `master`; CI and the publish workflow are configured for it.
- `@n8n/node-cli` version 0.23.0 or later is required for npm provenance support.

## 🚀 Usage

After installing the node and configuring OAuth2 credentials, you can incorporate Pinterest API operations into your n8n workflows.

### Basic workflow setup

1. Create a workflow in n8n.
2. Add the Pinterest node.
3. Select your Pinterest OAuth2 credential.
4. Choose the resource you want to work with, such as **Pin**, **Board**, **Media**, **User Account**, or **Entity History**.
5. Select the required operation.
6. Configure its parameters, IDs, filters, and other required fields.
7. Connect the node to the other nodes in your workflow.
8. Execute the workflow and inspect the returned data.

### Creating a video Pin

Video Pins require a video upload before the Pin itself is created.

1. Add a node that provides the video as binary data, such as an HTTP Request or file storage node.
2. Add the Pinterest node and choose **Media → Upload Video**.
3. Set **Binary Property** to the property that contains the video, and configure **Wait for Processing** if needed.
4. Execute the node. The output includes the `media_id`, `media_type`, and processing `status`.
5. Add another Pinterest node and choose **Pin → Create**.
6. Set **Media Source Type** to **Video ID**, then set **Media ID** to the uploaded `media_id`, for example `{{ $json.media_id }}`.
7. Provide a **Cover Image URL** (Pinterest requires a valid cover image for video Pins), then execute the Pin creation.

### Troubleshooting

If an operation fails:

- Verify that the Pinterest credential is authorized.
- Confirm that your application has the required API access and scopes.
- Check that the supplied resource IDs exist and are accessible to the connected account.
- Verify required fields and supported parameter values.
- Review the error returned by n8n and consult the relevant Pinterest API documentation.

For general workflow guidance, see the [n8n Try it out documentation](https://docs.n8n.io/try-it-out/).

## 🔗 Resources

- [Pinterest Developers Portal](https://developers.pinterest.com/) — manage developer applications and API access.
- [Pinterest API v5 documentation](https://developers.pinterest.com/docs/api/v5/) — API endpoints, request parameters, responses, and permissions.
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes) — community node discovery and installation.
- [n8n community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) — installation instructions.
- [n8n documentation](https://docs.n8n.io/) — workflow creation and node configuration.
- [GitHub repository](https://github.com/sinehypernova-0718/n8n-nodes-pinterest) — source code, issues, and contributions.

## 📝 Version history

### `0.5.0`

Adds the **Ad Groups** and **Ads** resources to the Pinterest integration for n8n, bringing the total to 11 resources.

- Adds Ad Group management, synchronous analytics, targeting analytics, and audience sizing.
- Adds dynamic titles review operations using presigned CSV upload and download URLs.
- Adds ad management, synchronous analytics, targeting analytics, and ad previews.
- Adds shareable ad preview records for ad groups, including product group and Collection promotions.
- Supports bookmark pagination and batch create/update operations for ad groups and ads.
- Documents beta ad group ID filters and Pinterest Sandbox limitations for dynamic titles operations.

### `0.4.0`

Adds the **Campaign** and **A/B Test** resources to the Pinterest integration for n8n, bringing the total to 9 resources.

- Adds the **Campaign** resource for managing campaigns and their analytics.
- **List Campaigns** — List campaigns for an ad account with bookmark pagination.
- **Create Campaigns** — Create 1–30 campaigns in a batch.
- **Update Campaigns** — Update 1–30 campaigns in a batch.
- **Get Campaign** — Retrieve one campaign.
- **Get Campaign Analytics** — Get campaign metrics for one or more campaigns.
- **Get Campaign Delivery Estimates** — Get delivery estimates for a campaign (beta, not available to all apps, disabled in Sandbox).
- **Get Targeting Analytics for Campaigns** — Break down campaign analytics by targeting type with validated targeting types and attribution types.
- **Get Pins Analytics** — Get promoted Pin analytics for ads, campaigns, or pins.

- Adds the **A/B Test** resource for managing advertiser experiments.
- **List AB Tests** — List AB tests for an ad account with bookmark pagination.
- **Create AB Test** — Create AB test batch items and associate experiment campaigns.
- **Get AB Test** — Retrieve one AB test and its experiment campaign associations.
- **Update AB Test** — Update AB test batch items and experiment campaign associations.
- Create and update accept JSON batch arrays with per-item results; partial successes return HTTP 200 with exceptions per item.
- `validate_only` option validates without persisting.
- Requires `ads:read` for list/get and `ads:write` for create/update; unavailable in API Sandbox.

This release extends the integration with campaign management, campaign analytics, and A/B test experiment management while preserving the existing resources and operations.

### `0.3.0`

Adds the Ad Account and Media Library resources to the Pinterest integration for n8n, bringing the total to 7 resources.

- Adds the **Ad Account** resource for managing ad accounts, their analytics, and MMM, analytics, conversion product, and template-based reports.
- **Create Ad Account** — Create an ad account.
- **Get Ad Account** — Get an ad account.
- **List Ad Accounts** — List accessible ad accounts.
- **Get Ad Account Analytics** — Get synchronous ad account analytics.
- **Get Ad Account Targeting Analytics** — Get analytics broken down by targeting type.
- **Delete Sandbox Ad Account Data** — Delete a sandbox ad account and its child entities.
- **Create MMM Report Request** — Create an asynchronous MMM report.
- **Get MMM Report** — Get a Marketing Mix Modeling report status or URL.
- **Create Analytics Report Request** — Create an asynchronous analytics report.
- **Get Analytics Report** — Get an asynchronous analytics report status or URL.
- **Create Conversion Product Report Request** — Create an asynchronous conversion product report.
- **Get Conversion Product Report** — Get a conversion product report status or URL.
- **List Templates** — List saved analytics report templates.
- **Create Template-Based Analytics Report** — Create an asynchronous report from a saved template.
- Adds the **Media Library** resource for managing business-owned advertising creatives.
- **Create Asset(s)** — Create media library assets from uploaded media.
- **Edit Asset(s)** — Rename or retag media library assets.
- **Get All Assets** — List business media library assets.
- **Get an Asset** — Get a media library asset.
- **Remove Asset(s)** — Remove media library assets.

This release also omits null fields from media library asset update requests so unchanged fields are not sent to the API, and extends the integration with ad account and media library management while preserving the existing resources and operations.

### `0.2.0`

Adds the User Account and Entity History resources to the Pinterest integration for n8n.

- Adds the **User Account** resource with 14 operations covering account details, account analytics, the following graph, linked businesses, and website verification.
- Adds **Get Analytics**, **Get Top Pins Analytics**, and **Get Top Video Pins Analytics**, including the user account filter and metric set, the required **Sort By** for top-pin reports, and date-range validation limited to the last 90 days.
- Adds **Get Websites**, **Verify Website**, **Unverify Website**, and **Get Website Verification Code** for claiming and verifying websites.
- Adds **Follow User**, **List Followers**, **List Following**, **List Following Boards**, and **List Following Interests**.
- Adds bookmark pagination with **Return All** and **Limit** support to the user account list operations, and handles the raw array response of **List Linked Businesses**.
- Adds the **Entity History** resource with a **Get** operation that reads the change history of ad entities for an ad account.
- Supports the required **Ad Account ID**, **Entity ID**, **Start Time**, and **End Time** parameters, plus the optional **Advertiser ID**, **Entity IDs**, **Field Filters**, and **User ID Filter** values, and the ascending or descending **Order** option.
- Validates the ad account ID, the Unix timestamps, and the numeric filter values locally, including the safe integer range.
- Expands the credential scope to include `user_accounts:write` and `ads:read`.
- Documents the User Account and Entity History operations, their filters and validation rules, and the updated permissions.

This release extends the integration with user account management and ad entity change history while preserving the existing resources and operations.

### `0.1.2`

Adds video media uploads and product-tag management to the Pinterest integration for n8n.

- Adds the **Media** resource with **Upload Video**, **Get Upload**, and **List Uploads** operations.
- Supports MP4, M4V, and MOV video uploads up to 512 MB, with optional processing polling and sanitized upload responses.
- Adds **Add Product Tags**, **List Product Tags**, and **Remove Product Tags** operations to the **Pin** resource.
- Validates hero and product Pin IDs locally, rejects empty product Pin IDs, and enforces the 1–24 limit and duplicate rejection for Add Product Tags.
- Documents product-tag eligibility rejection codes and association-only removal semantics.
- Adds bookmark pagination for media upload listings.
- Updates release automation, publish workflow handling, node metadata, and brand assets.
- Expands README documentation for media uploads, product tags, permissions, and release details.

This release extends the integration with video media handling and Pin product-tag management while preserving the existing resources and operations.

### `0.1.1`

Adds board section management to the Pinterest integration for n8n.

- Adds Create Board Section, Delete Board Section, Update Board Section, and List Board Sections operations.
- Adds List Pins on Board Section to retrieve Pins associated with a board section.
- Includes pagination for the new board section listing operations where implemented.

This release extends the Board resource with board section management while preserving the existing integration structure.

### `0.1.0`

Initial pre-1.0 release of the Pinterest integration for n8n.

- Introduces Pin and Board resources.
- Adds OAuth2 authentication for Pinterest API requests.
- Includes Pin creation, retrieval, listing, updating, deletion, saving, and analytics operations.
- Includes Board creation, retrieval, listing, updating, deletion, and listing Pins associated with a board.
- Includes pagination and operation-specific request handling where implemented.

This release establishes the initial integration structure, with further Pinterest resources and operations available for future development.

## 📄 License

This project is licensed under the [MIT License](LICENSE.md).

---

_This is an independent community project and is not an official Pinterest or n8n product._
