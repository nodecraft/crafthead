/**
 * Hytale Cosmetic Registry
 *
 * Loads and indexes CharacterCreator JSON files for cosmetic lookups.
 * Provides methods to resolve cosmetic IDs to their definitions.
 *
 * NOTE: These JSON files are bundled with the worker because they contain only
 * metadata (file paths, IDs, color definitions) and are not copyright-infringing
 * game assets. The actual model/texture/animation files are loaded from R2.
 */

import { SLOT_TO_FILE } from './types';
import bodyCharacteristicsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/BodyCharacteristics.json';
import capesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Capes.json';
import earAccessoryJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/EarAccessory.json';
import earsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Ears.json';
import eyebrowsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Eyebrows.json';
import eyesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Eyes.json';
import faceAccessoryJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/FaceAccessory.json';
import facesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Faces.json';
import facialHairJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/FacialHair.json';
import glovesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Gloves.json';
import gradientSetsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/GradientSets.json';
import haircutFallbacksJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/HaircutFallbacks.json';
import haircutsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Haircuts.json';
import headAccessoryJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/HeadAccessory.json';
import mouthsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Mouths.json';
import overpantsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Overpants.json';
import overtopsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Overtops.json';
import pantsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Pants.json';
import shoesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Shoes.json';
import skinFeaturesJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/SkinFeatures.json';
import undertopsJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Undertops.json';
import underwearJson from '../../../../assets/hytale/Cosmetics/CharacterCreator/Underwear.json';
import cosmeticParticlesJson from '../../../../assets/hytale/Particles/CosmeticParticles.json';

import type { HytaleSkin } from './api';
import type {
	CosmeticDefinition,
	CosmeticSlot,
	GradientColor,
	GradientSetDefinition,
	ParticleManifest,
	ResolvedCosmetic,
	ResolvedSkin,
} from './types';

const PARTICLE_MANIFEST = cosmeticParticlesJson as ParticleManifest;

// Type the imported JSON arrays
type SlotDefinitions = Record<string, CosmeticDefinition[]>;

/**
 * Map of slot file names to their loaded definitions
 */
const DEFINITION_FILES: SlotDefinitions = {
	BodyCharacteristics: bodyCharacteristicsJson as CosmeticDefinition[],
	Capes: capesJson as CosmeticDefinition[],
	EarAccessory: earAccessoryJson as CosmeticDefinition[],
	Ears: earsJson as CosmeticDefinition[],
	Eyebrows: eyebrowsJson as CosmeticDefinition[],
	Eyes: eyesJson as CosmeticDefinition[],
	FaceAccessory: faceAccessoryJson as CosmeticDefinition[],
	Faces: facesJson as CosmeticDefinition[],
	FacialHair: facialHairJson as CosmeticDefinition[],
	Gloves: glovesJson as CosmeticDefinition[],
	Haircuts: haircutsJson as CosmeticDefinition[],
	HeadAccessory: headAccessoryJson as CosmeticDefinition[],
	Mouths: mouthsJson as CosmeticDefinition[],
	Overpants: overpantsJson as CosmeticDefinition[],
	Overtops: overtopsJson as CosmeticDefinition[],
	Pants: pantsJson as CosmeticDefinition[],
	Shoes: shoesJson as CosmeticDefinition[],
	SkinFeatures: skinFeaturesJson as CosmeticDefinition[],
	Undertops: undertopsJson as CosmeticDefinition[],
	Underwear: underwearJson as CosmeticDefinition[],
};

const COSMETIC_FILES = [
	{ path: 'Cosmetics/CharacterCreator/Faces.json', content: facesJson },
	{ path: 'Cosmetics/CharacterCreator/Eyes.json', content: eyesJson },
	{ path: 'Cosmetics/CharacterCreator/Eyebrows.json', content: eyebrowsJson },
	{ path: 'Cosmetics/CharacterCreator/Mouths.json', content: mouthsJson },
	{ path: 'Cosmetics/CharacterCreator/Ears.json', content: earsJson },
	{ path: 'Cosmetics/CharacterCreator/Haircuts.json', content: haircutsJson },
	{ path: 'Cosmetics/CharacterCreator/FacialHair.json', content: facialHairJson },
	{ path: 'Cosmetics/CharacterCreator/Underwear.json', content: underwearJson },
	{ path: 'Cosmetics/CharacterCreator/FaceAccessory.json', content: faceAccessoryJson },
	{ path: 'Cosmetics/CharacterCreator/Capes.json', content: capesJson },
	{ path: 'Cosmetics/CharacterCreator/EarAccessory.json', content: earAccessoryJson },
	{ path: 'Cosmetics/CharacterCreator/Gloves.json', content: glovesJson },
	{ path: 'Cosmetics/CharacterCreator/HeadAccessory.json', content: headAccessoryJson },
	{ path: 'Cosmetics/CharacterCreator/GradientSets.json', content: gradientSetsJson },
	{ path: 'Cosmetics/CharacterCreator/Overpants.json', content: overpantsJson },
	{ path: 'Cosmetics/CharacterCreator/Overtops.json', content: overtopsJson },
	{ path: 'Cosmetics/CharacterCreator/Pants.json', content: pantsJson },
	{ path: 'Cosmetics/CharacterCreator/Shoes.json', content: shoesJson },
	{ path: 'Cosmetics/CharacterCreator/Undertops.json', content: undertopsJson },
	{ path: 'Cosmetics/CharacterCreator/HaircutFallbacks.json', content: haircutFallbacksJson },
	{ path: 'Cosmetics/CharacterCreator/BodyCharacteristics.json', content: bodyCharacteristicsJson },
	{ path: 'Particles/CosmeticParticles.json', content: cosmeticParticlesJson },
];

export interface SkinDefinition {
	Id: string;
	Model: string;
	GradientSet: string;
	GreyscaleTexture: string;
	Name: string;
	IsDefaultAsset?: boolean;
}

type CacheState = 'uninitialized' | 'loading' | 'loaded';

let cacheState: CacheState = 'uninitialized';
let indexedDefinitions: Map<string, Map<string, CosmeticDefinition>> | null = null;
let gradientSets: Map<string, GradientSetDefinition> | null = null;
let loadingPromise: Promise<void> | null = null;

/**
 * Ensure the registry is initialized before use
 * Handles concurrent calls to avoid duplicate initialization
 */
async function ensureInitialized(): Promise<void> {
	if (cacheState === 'loaded') {
		return;
	}

	if (cacheState === 'loading') {
		return loadingPromise as Promise<void>;
	}

	cacheState = 'loading';
	loadingPromise = (async () => {
		const loadedGradientSets = new Map(
			gradientSetsJson.map(set => [set.Id, set]),
		);

		const loadedIndexedDefinitions = new Map<string, Map<string, CosmeticDefinition>>();
		for (const [fileName, definitions] of Object.entries(DEFINITION_FILES)) {
			const indexedById = new Map<string, CosmeticDefinition>();
			for (const def of definitions) {
				if (def.Id) {
					indexedById.set(def.Id, def);
				}
			}
			loadedIndexedDefinitions.set(fileName, indexedById);
		}

		gradientSets = loadedGradientSets;
		indexedDefinitions = loadedIndexedDefinitions;
		cacheState = 'loaded';
	})();

	return loadingPromise;
}

/**
 * A definition resolved from a slot, possibly via a rename fallback.
 */
export interface ResolvedPart {
	definition: CosmeticDefinition;
	// Set only by a variant-level FallbackPartId (renamed variant).
	forcedVariant?: string;
}

/**
 * Resolve a saved cosmetic id within a slot, following rename fallbacks on a miss.
 *
 * Mirrors the WASM-side `resolve_part`: direct hits return immediately, and only on a
 * miss do we scan the slot for a renamed part (`FallbackPartIds`) or renamed variant
 * (`FallbackPartId`, variant-level checked first for deterministic precedence). Keeping
 * this in sync matters because this layer decides which model/texture/gradient assets get
 * bundled for WASM — without it, a renamed part's assets are never fetched and WASM's own
 * remap resolves to a part whose files are absent.
 */
export async function resolvePart(slot: CosmeticSlot, id: string): Promise<ResolvedPart | null> {
	await ensureInitialized();

	const fileName = SLOT_TO_FILE[slot];
	if (!fileName) {
		return null;
	}
	const slotIndex = (indexedDefinitions as Map<string, Map<string, CosmeticDefinition>>).get(fileName);
	if (!slotIndex) {
		return null;
	}

	const direct = slotIndex.get(id);
	if (direct) {
		return { definition: direct };
	}

	for (const definition of slotIndex.values()) {
		if (definition.Variants) {
			for (const [variantKey, variant] of Object.entries(definition.Variants)) {
				if (variant.FallbackPartId === id) {
					return { definition, forcedVariant: variantKey };
				}
			}
		}
	}

	for (const definition of slotIndex.values()) {
		if (definition.FallbackPartIds?.includes(id)) {
			return { definition };
		}
	}

	return null;
}

/**
 * Look up a gradient color by set ID and color ID
 */
export async function getGradient(setId: string, colorId: string): Promise<GradientColor | null> {
	await ensureInitialized();

	const gradientSet = (gradientSets as Map<string, GradientSetDefinition>).get(setId);
	if (!gradientSet) {
		return null;
	}
	return gradientSet.Gradients[colorId] ?? null;
}

/**
 * Parse a skin value to extract ID and optional color/variant
 *
 * Skin values can be in formats like:
 * - "Default" (just ID)
 * - "WavyShort.BrownDark" (ID with color)
 * - "Cape_Wasteland_Marauder.Red.NoNeck" (ID with color and variant)
 */
export function parseSkinValue(value: string): { id: string; color?: string; variant?: string; } {
	const parts = value.split('.');
	if (parts.length === 1) {
		return { id: parts[0] };
	} else if (parts.length === 2) {
		// Could be id.color or id.variant - need to check definition
		return { id: parts[0], color: parts[1] };
	} else if (parts.length >= 3) {
		return { id: parts[0], color: parts[1], variant: parts.slice(2).join('.') };
	}
	return { id: value };
}

/**
 * Resolve a single cosmetic slot to its full definition and asset paths
 */
export async function resolveCosmetic(
	slot: CosmeticSlot,
	value: string | null,
): Promise<ResolvedCosmetic | null> {
	if (!value) {
		return null;
	}

	const parsed = parseSkinValue(value);
	const resolved = await resolvePart(slot, parsed.id);

	if (!resolved) {
		console.warn(`Cosmetic definition not found: ${slot}/${parsed.id}`);
		return null;
	}

	const { definition, forcedVariant } = resolved;
	if (definition.Id !== parsed.id) {
		console.warn(`Remapped cosmetic ${slot}/${parsed.id} -> ${definition.Id}`);
	}

	// A variant-level fallback forces its variant; otherwise keep the saved variant only if
	// the new part still defines it (else fall through to default), so colour still carries.
	const effectiveVariant = forcedVariant
		?? (parsed.variant && definition.Variants?.[parsed.variant] ? parsed.variant : undefined);

	// Determine model and texture paths
	let modelPath: string | null = null;
	let texturePath: string | null = null;
	let baseColor: string[] | null = null;
	let gradientSetId: string | null = definition.GradientSet ?? null;

	// Check for variant
	if (effectiveVariant && definition.Variants) {
		const variant = definition.Variants[effectiveVariant];
		if (variant) {
			modelPath = variant.Model ?? definition.Model ?? null;

			// Check variant.Textures for color-specific textures
			if (parsed.color && variant.Textures) {
				const colorTexture = variant.Textures[parsed.color];
				if (colorTexture) {
					texturePath = colorTexture.Texture;
					if (colorTexture.BaseColor) {
						baseColor = colorTexture.BaseColor;
					}
				}
			}

			// Fallback to direct texture properties
			if (!texturePath) {
				texturePath = variant.GreyscaleTexture ?? variant.Texture ?? null;
			}

			if (variant.BaseColor && !baseColor) {
				baseColor = variant.BaseColor;
			}
		}
	} else if (definition.Textures) {
		const textureKey = parsed.color ?? Object.keys(definition.Textures)[0];
		const texture = definition.Textures[textureKey];
		if (texture) {
			texturePath = texture.Texture;
			baseColor = texture.BaseColor;
			gradientSetId = null; // No gradient for pre-colored textures
		}
		modelPath = definition.Model ?? null;
	} else {
		modelPath = definition.Model ?? null;
		texturePath = definition.GreyscaleTexture ?? null;
	}

	// Resolve gradient if applicable
	let gradientTexturePath: string | null = null;
	let colorId: string | null = null;
	if (gradientSetId && parsed.color) {
		colorId = parsed.color;
		const gradient = await getGradient(gradientSetId, parsed.color);
		if (gradient) {
			gradientTexturePath = gradient.Texture;
			baseColor = gradient.BaseColor;
		}
	}

	const fullModelPath = modelPath ? `Common/${modelPath}` : null;
	const fullTexturePath = texturePath ? `Common/${texturePath}` : null;

	const basePlayerAssets = new Set([
		'Common/Characters/Player.blockymodel',
		'Common/Characters/Animations/Default/Idle.blockyanim',
		'Common/Characters/Player_Textures/Player_Greyscale.png',
		'Common/Characters/Player_Textures/Player_Muscular_Greyscale.png',
	]);

	const particleTexturePaths: string[] = [];
	const variantParticles = effectiveVariant ? definition.Variants?.[effectiveVariant]?.Particles : undefined;
	for (const { SystemId: systemId } of [...definition.Particles ?? [], ...variantParticles ?? []]) {
		for (const { SpawnerId: spawnerId } of PARTICLE_MANIFEST.Systems[systemId]?.Spawners ?? []) {
			const texture = spawnerId ? PARTICLE_MANIFEST.Spawners[spawnerId]?.Particle?.Texture : undefined;
			if (texture) {
				particleTexturePaths.push(`Common/${texture}`);
			}
		}
	}

	return {
		slot,
		id: definition.Id,
		modelPath: fullModelPath && !basePlayerAssets.has(fullModelPath) ? fullModelPath : null,
		texturePath: fullTexturePath && !basePlayerAssets.has(fullTexturePath) ? fullTexturePath : null,
		gradientSetId,
		colorId,
		gradientTexturePath: gradientTexturePath ? `Common/${gradientTexturePath}` : null,
		baseColor,
		variant: effectiveVariant,
		particleTexturePaths,
	};
}

/**
 * Resolve a full skin configuration to all cosmetics and their assets
 */
export async function resolveSkin(skin: HytaleSkin): Promise<ResolvedSkin> {
	const cosmetics: ResolvedCosmetic[] = [];

	// Iterate over all slots in the skin
	const slots: CosmeticSlot[] = [
		'bodyCharacteristic',
		'underwear',
		'face',
		'ears',
		'mouth',
		'haircut',
		'facialHair',
		'eyebrows',
		'eyes',
		'pants',
		'overpants',
		'undertop',
		'overtop',
		'shoes',
		'headAccessory',
		'faceAccessory',
		'earAccessory',
		'skinFeature',
		'gloves',
		'cape',
	];

	const promises = slots.map(async (slot) => {
		const value = skin[slot];
		return resolveCosmetic(slot, value);
	});

	try {
		const resolvedCosmetics = await Promise.all(promises);
		cosmetics.push(...resolvedCosmetics.filter(cosmetic => cosmetic !== null));

		const bodyCharacteristicIndex = cosmetics.findIndex(cos => cos.slot === 'bodyCharacteristic');
		let skinTone: ResolvedCosmetic | null = null;

		if (bodyCharacteristicIndex !== -1) {
			skinTone = cosmetics[bodyCharacteristicIndex];
			cosmetics.splice(bodyCharacteristicIndex, 1);
		}

		// Propagate skin tone to other cosmetics that need it (e.g. Face, Ears)
		// These cosmetics often have "GradientSet": "Skin" but no explicit color in the profile
		if (skinTone && skinTone.gradientTexturePath) {
			for (const cosmetic of cosmetics) {
				const needsSkinTone = !cosmetic.gradientTexturePath && (
					cosmetic.gradientSetId === 'Skin' ||
					(skinTone.gradientSetId && cosmetic.gradientSetId === skinTone.gradientSetId)
				);

				if (needsSkinTone) {
					cosmetic.gradientTexturePath = skinTone.gradientTexturePath;
					cosmetic.baseColor = skinTone.baseColor;
					cosmetic.colorId = skinTone.colorId;
				// cosmetic.gradientSetId is already set matching the definition
				}
			}
		}

		return {
			cosmetics,
			skinTone,
		};
	} catch (error) {
		console.error('Error resolving skin:', error);
		return {
			cosmetics: [],
			skinTone: null,
		};
	}
}

/**
 * Get all unique asset paths needed to render a resolved skin
 */
export function getRequiredAssetPaths(resolvedSkin: ResolvedSkin): {
	models: string[];
	textures: string[];
	gradients: string[];
	particleTextures: string[];
} {
	const models = new Set<string>();
	const textures = new Set<string>();
	const gradients = new Set<string>();
	const particleTextures = new Set<string>();

	for (const cosmetic of resolvedSkin.cosmetics) {
		if (cosmetic.modelPath) {
			models.add(cosmetic.modelPath);
		}
		if (cosmetic.texturePath) {
			textures.add(cosmetic.texturePath);
		}
		for (const particleTexturePath of cosmetic.particleTexturePaths) {
			particleTextures.add(particleTexturePath);
		}
		if (cosmetic.gradientTexturePath) {
			gradients.add(cosmetic.gradientTexturePath);
		}
	}

	if (resolvedSkin.skinTone?.gradientTexturePath) {
		gradients.add(resolvedSkin.skinTone.gradientTexturePath);
	}

	return {
		models: [...models],
		textures: [...textures],
		gradients: [...gradients],
		particleTextures: [...particleTextures],
	};
}

// Pre-compute cosmetic JSON bytes at module load - these are static bundled files
const COSMETIC_JSON_BYTES: { path: string; bytes: Uint8Array; }[] = (() => {
	const encoder = new TextEncoder();
	return COSMETIC_FILES.map(({ path, content }) => {
		return {
			path,
			bytes: encoder.encode(JSON.stringify(content)),
		};
	});
})();

export function getCosmeticJsonBytes(): { path: string; bytes: Uint8Array; }[] {
	return COSMETIC_JSON_BYTES;
}

export function getCosmeticJson<T>(path: string): T {
	const content = COSMETIC_FILES.find(file => file.path === path)?.content;
	if (!content) {
		console.warn(`Cosmetic JSON not found: ${path}`);
		return {} as T;
	}
	return content as T;
}
