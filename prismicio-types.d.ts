import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type EsquinasDocumentDataSlicesSlice = EsquinasHeroSlice | EsquinasFormSlice | EsquinasCifrasSlice | EsquinasFranjaSlice | EsquinasVideoSlice | EsquinasTestimoniosSlice | EsquinasCitasSlice | EsquinasGaleriaSlice | EsquinasSumateSlice

/**
 * Content for Esquinas documents
 */
interface EsquinasDocumentData {
	/**
	 * Slice Zone field in *Esquinas*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<EsquinasDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Esquinas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: esquinas.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Esquinas*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: esquinas.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Esquinas*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Esquinas document from Prismic
 *
 * - **API ID**: `esquinas`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type EsquinasDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<EsquinasDocumentData>, "esquinas", Lang>;

type HomepageDocumentDataSlicesSlice = HomeHeroSlice | HomeFormSlice | EnTodosLadosSlice | LoQueCreoSlice | SobreMiSlice

/**
 * Content for Homepage documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *Homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Homepage document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

type PostDocumentDataSlicesSlice = never

/**
 * Content for Post documents
 */
interface PostDocumentData {
	/**
	 * Slice Zone field in *Post*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PostDocumentDataSlicesSlice>;
	
	/**
	 * Título field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Foto principal field in *Post*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.featured_image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	featured_image: prismic.ImageField<never>;
	
	/**
	 * Excerpt field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Contenido field in *Post*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;/**
	 * Meta Title field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: post.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: post.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Post*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Post document from Prismic
 *
 * - **API ID**: `post`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostDocumentData>, "post", Lang>;

/**
 * Item in *Settings → Enlaces del menú*
 */
export interface SettingsDocumentDataMenuItemsItem {
	/**
	 * Texto del enlace field in *Settings → Enlaces del menú*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.menu_items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Enlace field in *Settings → Enlaces del menú*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.menu_items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Settings → Redes sociales*
 */
export interface SettingsDocumentDataSocialLinksItem {
	/**
	 * Red social field in *Settings → Redes sociales*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_links[].network
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	network: prismic.SelectField<"facebook" | "x" | "instagram" | "youtube" | "tiktok">;
	
	/**
	 * URL del perfil field in *Settings → Redes sociales*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_links[].url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Usuario para mostrar field in *Settings → Redes sociales*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_links[].handle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	handle: prismic.KeyTextField;
}

/**
 * Content for Settings documents
 */
interface SettingsDocumentData {
	/**
	 * Enlaces del menú field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.menu_items[]
	 * - **Tab**: Menu
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	menu_items: prismic.GroupField<Simplify<SettingsDocumentDataMenuItemsItem>>;/**
	 * Redes sociales field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.social_links[]
	 * - **Tab**: Social media
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	social_links: prismic.GroupField<Simplify<SettingsDocumentDataSocialLinksItem>>;
}

/**
 * Settings document from Prismic
 *
 * - **API ID**: `settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingsDocumentData>, "settings", Lang>;

export type AllDocumentTypes = EsquinasDocument | HomepageDocument | PostDocument | SettingsDocument;

/**
 * Item in *EnTodosLados → Default → Primary → Fotos*
 */
export interface EnTodosLadosSliceDefaultPrimaryPhotosItem {
	/**
	 * Foto field in *EnTodosLados → Default → Primary → Fotos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.photos[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Link field in *EnTodosLados → Default → Primary → Fotos*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.photos[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *EnTodosLados → Default → Primary → Videos*
 */
export interface EnTodosLadosSliceDefaultPrimaryVideosItem {
	/**
	 * Imagen field in *EnTodosLados → Default → Primary → Videos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * URL del video field in *EnTodosLados → Default → Primary → Videos*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[].video_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Título field in *EnTodosLados → Default → Primary → Videos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Fecha field in *EnTodosLados → Default → Primary → Videos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[].date
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	date: prismic.KeyTextField;
	
	/**
	 * Logo del canal field in *EnTodosLados → Default → Primary → Videos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[].channel_logo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	channel_logo: prismic.ImageField<never>;
}

/**
 * Item in *EnTodosLados → Default → Primary → Tweets*
 */
export interface EnTodosLadosSliceDefaultPrimaryTweetsItem {
	/**
	 * URL del tweet field in *EnTodosLados → Default → Primary → Tweets*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.tweets[].tweet_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	tweet_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *EnTodosLados → Default → Primary*
 */
export interface EnTodosLadosSliceDefaultPrimary {
	/**
	 * Kilómetros field in *EnTodosLados → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.kilometers
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	kilometers: prismic.NumberField;
	
	/**
	 * Título field in *EnTodosLados → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Fotos field in *EnTodosLados → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.photos[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	photos: prismic.GroupField<Simplify<EnTodosLadosSliceDefaultPrimaryPhotosItem>>;
	
	/**
	 * Videos field in *EnTodosLados → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.videos[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	videos: prismic.GroupField<Simplify<EnTodosLadosSliceDefaultPrimaryVideosItem>>;
	
	/**
	 * Tweets field in *EnTodosLados → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: en_todos_lados.default.primary.tweets[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tweets: prismic.GroupField<Simplify<EnTodosLadosSliceDefaultPrimaryTweetsItem>>;
}

/**
 * Default variation for EnTodosLados Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnTodosLadosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EnTodosLadosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EnTodosLados*
 */
type EnTodosLadosSliceVariation = EnTodosLadosSliceDefault

/**
 * EnTodosLados Shared Slice
 *
 * - **API ID**: `en_todos_lados`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EnTodosLadosSlice = prismic.SharedSlice<"en_todos_lados", EnTodosLadosSliceVariation>;

/**
 * Item in *EsquinasCifras → Default → Primary → Cifras*
 */
export interface EsquinasCifrasSliceDefaultPrimaryItemsItem {
	/**
	 * Número field in *EsquinasCifras → Default → Primary → Cifras*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 32.000
	 * - **API ID Path**: esquinas_cifras.default.primary.items[].number
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	number: prismic.KeyTextField;
	
	/**
	 * Descripción field in *EsquinasCifras → Default → Primary → Cifras*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: PyMEs cerradas
	 * - **API ID Path**: esquinas_cifras.default.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
}

/**
 * Primary content in *EsquinasCifras → Default → Primary*
 */
export interface EsquinasCifrasSliceDefaultPrimary {
	/**
	 * Título field in *EsquinasCifras → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_cifras.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Título en negrita (segunda línea) field in *EsquinasCifras → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_cifras.default.primary.title_bold
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title_bold: prismic.KeyTextField;
	
	/**
	 * Cifras field in *EsquinasCifras → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_cifras.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<EsquinasCifrasSliceDefaultPrimaryItemsItem>>;
	
	/**
	 * Fuente de los números field in *EsquinasCifras → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_cifras.default.primary.source
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	source: prismic.RichTextField;
}

/**
 * Default variation for EsquinasCifras Slice
 *
 * - **API ID**: `default`
 * - **Description**: Cifras destacadas, de a cuatro
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasCifrasSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasCifrasSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasCifras*
 */
type EsquinasCifrasSliceVariation = EsquinasCifrasSliceDefault

/**
 * EsquinasCifras Shared Slice
 *
 * - **API ID**: `esquinas_cifras`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasCifrasSlice = prismic.SharedSlice<"esquinas_cifras", EsquinasCifrasSliceVariation>;

/**
 * Item in *EsquinasCitas → Default → Primary → Testimonios*
 */
export interface EsquinasCitasSliceDefaultPrimaryItemsItem {
	/**
	 * Testimonio field in *EsquinasCitas → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_citas.default.primary.items[].quote
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	quote: prismic.KeyTextField;
	
	/**
	 * Nombre field in *EsquinasCitas → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_citas.default.primary.items[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Lugar field in *EsquinasCitas → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_citas.default.primary.items[].place
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	place: prismic.KeyTextField;
}

/**
 * Primary content in *EsquinasCitas → Default → Primary*
 */
export interface EsquinasCitasSliceDefaultPrimary {
	/**
	 * Testimonios field in *EsquinasCitas → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_citas.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<EsquinasCitasSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for EsquinasCitas Slice
 *
 * - **API ID**: `default`
 * - **Description**: Carrusel de testimonios escritos
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasCitasSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasCitasSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasCitas*
 */
type EsquinasCitasSliceVariation = EsquinasCitasSliceDefault

/**
 * EsquinasCitas Shared Slice
 *
 * - **API ID**: `esquinas_citas`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasCitasSlice = prismic.SharedSlice<"esquinas_citas", EsquinasCitasSliceVariation>;

/**
 * Primary content in *EsquinasForm → Default → Primary*
 */
export interface EsquinasFormSliceDefaultPrimary {
	/**
	 * Título field in *EsquinasForm → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_form.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Texto field in *EsquinasForm → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_form.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Texto de ayuda del mensaje field in *EsquinasForm → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Compartí tu mensaje...
	 * - **API ID Path**: esquinas_form.default.primary.message_placeholder
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	message_placeholder: prismic.KeyTextField;
	
	/**
	 * Texto del botón field in *EsquinasForm → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Enviar
	 * - **API ID Path**: esquinas_form.default.primary.button_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	button_label: prismic.KeyTextField;
}

/**
 * Default variation for EsquinasForm Slice
 *
 * - **API ID**: `default`
 * - **Description**: Formulario con mensaje
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasFormSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasFormSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasForm*
 */
type EsquinasFormSliceVariation = EsquinasFormSliceDefault

/**
 * EsquinasForm Shared Slice
 *
 * - **API ID**: `esquinas_form`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasFormSlice = prismic.SharedSlice<"esquinas_form", EsquinasFormSliceVariation>;

/**
 * Primary content in *EsquinasFranja → Verde → Primary*
 */
export interface EsquinasFranjaSliceDefaultPrimary {
	/**
	 * Frase field in *EsquinasFranja → Verde → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_franja.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	text: prismic.KeyTextField;
}

/**
 * Verde variation for EsquinasFranja Slice
 *
 * - **API ID**: `default`
 * - **Description**: Franja verde con una frase
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasFranjaSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasFranjaSliceDefaultPrimary>, never>;

/**
 * Primary content in *EsquinasFranja → Azul → Primary*
 */
export interface EsquinasFranjaSliceAzulPrimary {
	/**
	 * Título field in *EsquinasFranja → Azul → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_franja.azul.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Subtítulo field in *EsquinasFranja → Azul → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_franja.azul.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
}

/**
 * Azul variation for EsquinasFranja Slice
 *
 * - **API ID**: `azul`
 * - **Description**: Franja azul con título y subtítulo
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasFranjaSliceAzul = prismic.SharedSliceVariation<"azul", Simplify<EsquinasFranjaSliceAzulPrimary>, never>;

/**
 * Slice variation for *EsquinasFranja*
 */
type EsquinasFranjaSliceVariation = EsquinasFranjaSliceDefault | EsquinasFranjaSliceAzul

/**
 * EsquinasFranja Shared Slice
 *
 * - **API ID**: `esquinas_franja`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasFranjaSlice = prismic.SharedSlice<"esquinas_franja", EsquinasFranjaSliceVariation>;

/**
 * Item in *EsquinasGaleria → Default → Primary → Fotos*
 */
export interface EsquinasGaleriaSliceDefaultPrimaryPhotosItem {
	/**
	 * Foto field in *EsquinasGaleria → Default → Primary → Fotos*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_galeria.default.primary.photos[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *EsquinasGaleria → Default → Primary*
 */
export interface EsquinasGaleriaSliceDefaultPrimary {
	/**
	 * Título field in *EsquinasGaleria → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_galeria.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Fotos field in *EsquinasGaleria → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_galeria.default.primary.photos[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	photos: prismic.GroupField<Simplify<EsquinasGaleriaSliceDefaultPrimaryPhotosItem>>;
}

/**
 * Default variation for EsquinasGaleria Slice
 *
 * - **API ID**: `default`
 * - **Description**: Galería de fotos
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasGaleriaSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasGaleriaSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasGaleria*
 */
type EsquinasGaleriaSliceVariation = EsquinasGaleriaSliceDefault

/**
 * EsquinasGaleria Shared Slice
 *
 * - **API ID**: `esquinas_galeria`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasGaleriaSlice = prismic.SharedSlice<"esquinas_galeria", EsquinasGaleriaSliceVariation>;

/**
 * Primary content in *EsquinasHero → Default → Primary*
 */
export interface EsquinasHeroSliceDefaultPrimary {
	/**
	 * Volanta (arriba del recuadro) field in *EsquinasHero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_hero.default.primary.kicker
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	kicker: prismic.KeyTextField;
	
	/**
	 * Título field in *EsquinasHero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Texto field in *EsquinasHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_hero.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Imagen de escritorio field in *EsquinasHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_hero.default.primary.desktop_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	desktop_image: prismic.ImageField<never>;
	
	/**
	 * Imagen para móvil field in *EsquinasHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_hero.default.primary.mobile_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	mobile_image: prismic.ImageField<never>;
}

/**
 * Default variation for EsquinasHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Portada con foto y recuadro de texto
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasHero*
 */
type EsquinasHeroSliceVariation = EsquinasHeroSliceDefault

/**
 * EsquinasHero Shared Slice
 *
 * - **API ID**: `esquinas_hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasHeroSlice = prismic.SharedSlice<"esquinas_hero", EsquinasHeroSliceVariation>;

/**
 * Primary content in *EsquinasSumate → Default → Primary*
 */
export interface EsquinasSumateSliceDefaultPrimary {
	/**
	 * Título field in *EsquinasSumate → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_sumate.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Texto del botón field in *EsquinasSumate → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Quiero ser parte
	 * - **API ID Path**: esquinas_sumate.default.primary.button_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	button_label: prismic.KeyTextField;
}

/**
 * Default variation for EsquinasSumate Slice
 *
 * - **API ID**: `default`
 * - **Description**: Formulario Sumate
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasSumateSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasSumateSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasSumate*
 */
type EsquinasSumateSliceVariation = EsquinasSumateSliceDefault

/**
 * EsquinasSumate Shared Slice
 *
 * - **API ID**: `esquinas_sumate`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasSumateSlice = prismic.SharedSlice<"esquinas_sumate", EsquinasSumateSliceVariation>;

/**
 * Item in *EsquinasTestimonios → Default → Primary → Testimonios*
 */
export interface EsquinasTestimoniosSliceDefaultPrimaryItemsItem {
	/**
	 * Foto (vertical) field in *EsquinasTestimonios → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_testimonios.default.primary.items[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * URL de YouTube field in *EsquinasTestimonios → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_testimonios.default.primary.items[].video_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Lugar field in *EsquinasTestimonios → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_testimonios.default.primary.items[].place
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	place: prismic.KeyTextField;
	
	/**
	 * Fecha field in *EsquinasTestimonios → Default → Primary → Testimonios*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 21.11.2026
	 * - **API ID Path**: esquinas_testimonios.default.primary.items[].date
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	date: prismic.KeyTextField;
}

/**
 * Primary content in *EsquinasTestimonios → Default → Primary*
 */
export interface EsquinasTestimoniosSliceDefaultPrimary {
	/**
	 * Título field in *EsquinasTestimonios → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_testimonios.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Testimonios field in *EsquinasTestimonios → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_testimonios.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<EsquinasTestimoniosSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for EsquinasTestimonios Slice
 *
 * - **API ID**: `default`
 * - **Description**: Carrusel de testimonios en video
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasTestimoniosSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasTestimoniosSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasTestimonios*
 */
type EsquinasTestimoniosSliceVariation = EsquinasTestimoniosSliceDefault

/**
 * EsquinasTestimonios Shared Slice
 *
 * - **API ID**: `esquinas_testimonios`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasTestimoniosSlice = prismic.SharedSlice<"esquinas_testimonios", EsquinasTestimoniosSliceVariation>;

/**
 * Item in *EsquinasVideo → Default → Primary → Más videos (arma el carrusel)*
 */
export interface EsquinasVideoSliceDefaultPrimaryMoreVideosItem {
	/**
	 * Imagen de portada (respaldo del video corto) field in *EsquinasVideo → Default → Primary → Más videos (arma el carrusel)*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.more_videos[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Video corto (MP4 sin audio, 10-15 s, menos de 8 MB) field in *EsquinasVideo → Default → Primary → Más videos (arma el carrusel)*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.more_videos[].short_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	short_video: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * URL de YouTube (video completo) field in *EsquinasVideo → Default → Primary → Más videos (arma el carrusel)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.more_videos[].video_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Título del video (accesibilidad) field in *EsquinasVideo → Default → Primary → Más videos (arma el carrusel)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.more_videos[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *EsquinasVideo → Default → Primary*
 */
export interface EsquinasVideoSliceDefaultPrimary {
	/**
	 * Imagen de portada (respaldo del video corto) field in *EsquinasVideo → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Video corto (MP4 sin audio, 10-15 s, menos de 8 MB) field in *EsquinasVideo → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.short_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	short_video: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * URL de YouTube (video completo) field in *EsquinasVideo → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.video_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Título del video (accesibilidad) field in *EsquinasVideo → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Más videos (arma el carrusel) field in *EsquinasVideo → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: esquinas_video.default.primary.more_videos[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	more_videos: prismic.GroupField<Simplify<EsquinasVideoSliceDefaultPrimaryMoreVideosItem>>;
}

/**
 * Default variation for EsquinasVideo Slice
 *
 * - **API ID**: `default`
 * - **Description**: Video principal
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasVideoSliceDefault = prismic.SharedSliceVariation<"default", Simplify<EsquinasVideoSliceDefaultPrimary>, never>;

/**
 * Slice variation for *EsquinasVideo*
 */
type EsquinasVideoSliceVariation = EsquinasVideoSliceDefault

/**
 * EsquinasVideo Shared Slice
 *
 * - **API ID**: `esquinas_video`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type EsquinasVideoSlice = prismic.SharedSlice<"esquinas_video", EsquinasVideoSliceVariation>;

/**
 * Primary content in *HomeForm → Default → Primary*
 */
export interface HomeFormSliceDefaultPrimary {
	/**
	 * Título field in *HomeForm → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_form.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Video de fondo field in *HomeForm → Default → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_form.default.primary.background_video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	background_video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * Default variation for HomeForm Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeFormSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HomeFormSliceDefaultPrimary>, never>;

/**
 * Slice variation for *HomeForm*
 */
type HomeFormSliceVariation = HomeFormSliceDefault

/**
 * HomeForm Shared Slice
 *
 * - **API ID**: `home_form`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeFormSlice = prismic.SharedSlice<"home_form", HomeFormSliceVariation>;

/**
 * Primary content in *HomeHero → Default → Primary*
 */
export interface HomeHeroSliceDefaultPrimary {
	/**
	 * Texto del título field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.tagline
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tagline: prismic.KeyTextField;
	
	/**
	 * Imagen de escritorio field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.desktop_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	desktop_image: prismic.ImageField<never>;
	
	/**
	 * Imagen para móvil field in *HomeHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: home_hero.default.primary.mobile_image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	mobile_image: prismic.ImageField<never>;
}

/**
 * Default variation for HomeHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HomeHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *HomeHero*
 */
type HomeHeroSliceVariation = HomeHeroSliceDefault

/**
 * HomeHero Shared Slice
 *
 * - **API ID**: `home_hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HomeHeroSlice = prismic.SharedSlice<"home_hero", HomeHeroSliceVariation>;

/**
 * Item in *LoQueCreo → Default → Primary → Noticias*
 */
export interface LoQueCreoSliceDefaultPrimaryItemsItem {
	/**
	 * Noticia field in *LoQueCreo → Default → Primary → Noticias*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: lo_que_creo.default.primary.items[].post
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	post: prismic.ContentRelationshipField<"post">;
}

/**
 * Primary content in *LoQueCreo → Default → Primary*
 */
export interface LoQueCreoSliceDefaultPrimary {
	/**
	 * Volanta field in *LoQueCreo → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: lo_que_creo.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Título field in *LoQueCreo → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: lo_que_creo.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link Ver todos field in *LoQueCreo → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: lo_que_creo.default.primary.view_all_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	view_all_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Noticias field in *LoQueCreo → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: lo_que_creo.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<LoQueCreoSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for LoQueCreo Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LoQueCreoSliceDefault = prismic.SharedSliceVariation<"default", Simplify<LoQueCreoSliceDefaultPrimary>, never>;

/**
 * Slice variation for *LoQueCreo*
 */
type LoQueCreoSliceVariation = LoQueCreoSliceDefault

/**
 * LoQueCreo Shared Slice
 *
 * - **API ID**: `lo_que_creo`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LoQueCreoSlice = prismic.SharedSlice<"lo_que_creo", LoQueCreoSliceVariation>;

/**
 * Item in *SobreMi → Default → Primary → Videos*
 */
export interface SobreMiSliceDefaultPrimaryVideosItem {
	/**
	 * URL de YouTube field in *SobreMi → Default → Primary → Videos*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.videos[].youtube_url
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	youtube_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Título field in *SobreMi → Default → Primary → Videos*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.videos[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Primary content in *SobreMi → Default → Primary*
 */
export interface SobreMiSliceDefaultPrimary {
	/**
	 * Título field in *SobreMi → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Imagen field in *SobreMi → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Texto field in *SobreMi → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Videos field in *SobreMi → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sobre_mi.default.primary.videos[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	videos: prismic.GroupField<Simplify<SobreMiSliceDefaultPrimaryVideosItem>>;
}

/**
 * Default variation for SobreMi Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SobreMiSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SobreMiSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SobreMi*
 */
type SobreMiSliceVariation = SobreMiSliceDefault

/**
 * SobreMi Shared Slice
 *
 * - **API ID**: `sobre_mi`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SobreMiSlice = prismic.SharedSlice<"sobre_mi", SobreMiSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			EsquinasDocument,
			EsquinasDocumentData,
			EsquinasDocumentDataSlicesSlice,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			PostDocument,
			PostDocumentData,
			PostDocumentDataSlicesSlice,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataMenuItemsItem,
			SettingsDocumentDataSocialLinksItem,
			AllDocumentTypes,
			EnTodosLadosSlice,
			EnTodosLadosSliceDefaultPrimaryPhotosItem,
			EnTodosLadosSliceDefaultPrimaryVideosItem,
			EnTodosLadosSliceDefaultPrimaryTweetsItem,
			EnTodosLadosSliceDefaultPrimary,
			EnTodosLadosSliceVariation,
			EnTodosLadosSliceDefault,
			EsquinasCifrasSlice,
			EsquinasCifrasSliceDefaultPrimaryItemsItem,
			EsquinasCifrasSliceDefaultPrimary,
			EsquinasCifrasSliceVariation,
			EsquinasCifrasSliceDefault,
			EsquinasCitasSlice,
			EsquinasCitasSliceDefaultPrimaryItemsItem,
			EsquinasCitasSliceDefaultPrimary,
			EsquinasCitasSliceVariation,
			EsquinasCitasSliceDefault,
			EsquinasFormSlice,
			EsquinasFormSliceDefaultPrimary,
			EsquinasFormSliceVariation,
			EsquinasFormSliceDefault,
			EsquinasFranjaSlice,
			EsquinasFranjaSliceDefaultPrimary,
			EsquinasFranjaSliceAzulPrimary,
			EsquinasFranjaSliceVariation,
			EsquinasFranjaSliceDefault,
			EsquinasFranjaSliceAzul,
			EsquinasGaleriaSlice,
			EsquinasGaleriaSliceDefaultPrimaryPhotosItem,
			EsquinasGaleriaSliceDefaultPrimary,
			EsquinasGaleriaSliceVariation,
			EsquinasGaleriaSliceDefault,
			EsquinasHeroSlice,
			EsquinasHeroSliceDefaultPrimary,
			EsquinasHeroSliceVariation,
			EsquinasHeroSliceDefault,
			EsquinasSumateSlice,
			EsquinasSumateSliceDefaultPrimary,
			EsquinasSumateSliceVariation,
			EsquinasSumateSliceDefault,
			EsquinasTestimoniosSlice,
			EsquinasTestimoniosSliceDefaultPrimaryItemsItem,
			EsquinasTestimoniosSliceDefaultPrimary,
			EsquinasTestimoniosSliceVariation,
			EsquinasTestimoniosSliceDefault,
			EsquinasVideoSlice,
			EsquinasVideoSliceDefaultPrimaryMoreVideosItem,
			EsquinasVideoSliceDefaultPrimary,
			EsquinasVideoSliceVariation,
			EsquinasVideoSliceDefault,
			HomeFormSlice,
			HomeFormSliceDefaultPrimary,
			HomeFormSliceVariation,
			HomeFormSliceDefault,
			HomeHeroSlice,
			HomeHeroSliceDefaultPrimary,
			HomeHeroSliceVariation,
			HomeHeroSliceDefault,
			LoQueCreoSlice,
			LoQueCreoSliceDefaultPrimaryItemsItem,
			LoQueCreoSliceDefaultPrimary,
			LoQueCreoSliceVariation,
			LoQueCreoSliceDefault,
			SobreMiSlice,
			SobreMiSliceDefaultPrimaryVideosItem,
			SobreMiSliceDefaultPrimary,
			SobreMiSliceVariation,
			SobreMiSliceDefault
		}
	}
}