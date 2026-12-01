import { a as __toESM, t as __commonJSMin } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Pencil, $t as CircleCheck, At as Globe, B as Search, Bt as ExternalLink, Cn as ArrowRight, D as Square, En as require_react, Gt as Copy, H as RefreshCw, I as Share2, K as Play, N as ShieldCheck, O as Sparkles, Pt as Film, Qt as CirclePause, R as Server, Rt as Eye, St as Layers, Tn as Activity, U as Radio, V as RotateCcw, Vt as Download, W as QrCode, Yt as Clock, Zt as CirclePlay, a as Webhook, an as ChartColumn, b as TrendingUp, bt as Lightbulb, c as Volume2, ct as Mic, dt as Megaphone, f as UserX, ft as Maximize2, g as Upload, h as UserCheck, it as Music, j as SlidersVertical, lt as MessageSquare, mn as BookOpen, n as X, nn as ChevronDown, nt as Palette, on as Camera, rn as Check, s as VolumeX, st as Minimize2, tt as Pause, u as Users, un as CalendarDays, vt as LoaderCircle, wn as ArrowLeft, x as Trash2, y as TriangleAlert, z as Send } from "./vendor-icons-B_cDp4zM.js";
import { C as BroadcastBannerCard, D as FlaticonIcon, E as BroadcastTickerCard, T as BroadcastRibbonCard, _ as CustomSelect, a as setSupportThreadStatus, b as CategoryTabs, d as setDesignVersion, f as useDesignVersion, o as subscribeAdminSupportThreads, r as sendAdminSupportReply, s as subscribeSupportMessages, t as markThreadReadByAdmin, y as CategoryPanel } from "./index-D-KudG69.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { At as ETHIOPIAN_EMERGENCY_HOTLINES, O as auth, Zt as isNativeCapacitor, cn as triggerHaptic, jt as ETHIOPIAN_USSD_CODES, ln as decodeSoundCnToOfflineBuffer, lt as firstGraphemes, n as useCalls, ut as formatDateTime, x as toEatDateString, yt as formatEthiopianShort } from "./CallsContext-BpYWuRBc.js";
import { t as Share } from "./esm-BBDW_Ahq.js";
import { c as APP_NAME, f as APP_TELEGRAM_URL, m as APP_VERSION_NAME, p as APP_VERSION } from "./backNavigation-ZpsNtuNU.js";
import { a as saveAndShareBytes, i as downloadTextFile } from "./export-Duee0Ei0.js";
// src/components/CollapsibleSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function CollapsibleSection({ title, summary, icon: Icon, flaticon, open, onToggle, rightHint, children, className = "", contentClassName = "" }) {
	const prefersReducedMotion = useReducedMotion();
	const baseId = (0, import_react.useId)();
	const headerId = `${baseId}-header`;
	const panelId = `${baseId}-panel`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			id: headerId,
			type: "button",
			"aria-expanded": open,
			"aria-controls": panelId,
			onClick: () => {
				triggerHaptic("tap");
				onToggle();
			},
			className: "w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 min-w-0 flex-1",
				children: [(flaticon || Icon) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
					children: flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
						name: flaticon,
						className: "text-[17px]"
					}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
						children: title
					}), summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
						children: summary
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
				children: [rightHint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden sm:inline",
					children: rightHint
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					size: 16,
					className: `transition-transform duration-200 ${open ? "rotate-180 text-[#FF6A00]" : ""}`
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				id: panelId,
				role: "region",
				"aria-labelledby": headerId,
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					height: 0
				},
				animate: prefersReducedMotion ? { opacity: 1 } : {
					opacity: 1,
					height: "auto"
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					height: 0
				},
				transition: {
					duration: prefersReducedMotion ? .08 : .14,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `border-t border-[#DDE4EA] dark:border-[var(--dark-border)] ${contentClassName}`,
					children
				})
			})
		})]
	});
}
// node_modules/mp4-muxer/build/mp4-muxer.mjs
var __accessCheck = (obj, member, msg) => {
	if (!member.has(obj)) throw TypeError("Cannot " + msg);
};
var __privateGet = (obj, member, getter) => {
	__accessCheck(obj, member, "read from private field");
	return getter ? getter.call(obj) : member.get(obj);
};
var __privateAdd = (obj, member, value) => {
	if (member.has(obj)) throw TypeError("Cannot add the same private member more than once");
	member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
};
var __privateSet = (obj, member, value, setter) => {
	__accessCheck(obj, member, "write to private field");
	setter ? setter.call(obj, value) : member.set(obj, value);
	return value;
};
var __privateWrapper = (obj, member, setter, getter) => ({
	set _(value) {
		__privateSet(obj, member, value, setter);
	},
	get _() {
		return __privateGet(obj, member, getter);
	}
});
var __privateMethod = (obj, member, method) => {
	__accessCheck(obj, member, "access private method");
	return method;
};
var bytes = /* @__PURE__ */ new Uint8Array(8);
var view = new DataView(bytes.buffer);
var u8 = (value) => {
	return [(value % 256 + 256) % 256];
};
var u16 = (value) => {
	view.setUint16(0, value, false);
	return [bytes[0], bytes[1]];
};
var i16 = (value) => {
	view.setInt16(0, value, false);
	return [bytes[0], bytes[1]];
};
var u24 = (value) => {
	view.setUint32(0, value, false);
	return [
		bytes[1],
		bytes[2],
		bytes[3]
	];
};
var u32 = (value) => {
	view.setUint32(0, value, false);
	return [
		bytes[0],
		bytes[1],
		bytes[2],
		bytes[3]
	];
};
var i32 = (value) => {
	view.setInt32(0, value, false);
	return [
		bytes[0],
		bytes[1],
		bytes[2],
		bytes[3]
	];
};
var u64 = (value) => {
	view.setUint32(0, Math.floor(value / 2 ** 32), false);
	view.setUint32(4, value, false);
	return [
		bytes[0],
		bytes[1],
		bytes[2],
		bytes[3],
		bytes[4],
		bytes[5],
		bytes[6],
		bytes[7]
	];
};
var fixed_8_8 = (value) => {
	view.setInt16(0, 256 * value, false);
	return [bytes[0], bytes[1]];
};
var fixed_16_16 = (value) => {
	view.setInt32(0, 2 ** 16 * value, false);
	return [
		bytes[0],
		bytes[1],
		bytes[2],
		bytes[3]
	];
};
var fixed_2_30 = (value) => {
	view.setInt32(0, 2 ** 30 * value, false);
	return [
		bytes[0],
		bytes[1],
		bytes[2],
		bytes[3]
	];
};
var ascii = (text, nullTerminated = false) => {
	let bytes2 = Array(text.length).fill(null).map((_, i) => text.charCodeAt(i));
	if (nullTerminated) bytes2.push(0);
	return bytes2;
};
var last = (arr) => {
	return arr && arr[arr.length - 1];
};
var lastPresentedSample = (samples) => {
	let result = void 0;
	for (let sample of samples) if (!result || sample.presentationTimestamp > result.presentationTimestamp) result = sample;
	return result;
};
var intoTimescale = (timeInSeconds, timescale, round = true) => {
	let value = timeInSeconds * timescale;
	return round ? Math.round(value) : value;
};
var rotationMatrix = (rotationInDegrees) => {
	let theta = rotationInDegrees * (Math.PI / 180);
	let cosTheta = Math.cos(theta);
	let sinTheta = Math.sin(theta);
	return [
		cosTheta,
		sinTheta,
		0,
		-sinTheta,
		cosTheta,
		0,
		0,
		0,
		1
	];
};
var IDENTITY_MATRIX = rotationMatrix(0);
var matrixToBytes = (matrix) => {
	return [
		fixed_16_16(matrix[0]),
		fixed_16_16(matrix[1]),
		fixed_2_30(matrix[2]),
		fixed_16_16(matrix[3]),
		fixed_16_16(matrix[4]),
		fixed_2_30(matrix[5]),
		fixed_16_16(matrix[6]),
		fixed_16_16(matrix[7]),
		fixed_2_30(matrix[8])
	];
};
var deepClone = (x) => {
	if (!x) return x;
	if (typeof x !== "object") return x;
	if (Array.isArray(x)) return x.map(deepClone);
	return Object.fromEntries(Object.entries(x).map(([key, value]) => [key, deepClone(value)]));
};
var isU32 = (value) => {
	return value >= 0 && value < 2 ** 32;
};
var box = (type, contents, children) => ({
	type,
	contents: contents && new Uint8Array(contents.flat(10)),
	children
});
var fullBox = (type, version, flags, contents, children) => box(type, [
	u8(version),
	u24(flags),
	contents ?? []
], children);
var ftyp = (details) => {
	let minorVersion = 512;
	if (details.fragmented) return box("ftyp", [
		ascii("iso5"),
		u32(minorVersion),
		ascii("iso5"),
		ascii("iso6"),
		ascii("mp41")
	]);
	return box("ftyp", [
		ascii("isom"),
		u32(minorVersion),
		ascii("isom"),
		details.holdsAvc ? ascii("avc1") : [],
		ascii("mp41")
	]);
};
var mdat = (reserveLargeSize) => ({
	type: "mdat",
	largeSize: reserveLargeSize
});
var free = (size) => ({
	type: "free",
	size
});
var moov = (tracks, creationTime, fragmented = false) => box("moov", null, [
	mvhd(creationTime, tracks),
	...tracks.map((x) => trak(x, creationTime)),
	fragmented ? mvex(tracks) : null
]);
var mvhd = (creationTime, tracks) => {
	let duration = intoTimescale(Math.max(0, ...tracks.filter((x) => x.samples.length > 0).map((x) => {
		const lastSample = lastPresentedSample(x.samples);
		return lastSample.presentationTimestamp + lastSample.duration;
	})), GLOBAL_TIMESCALE);
	let nextTrackId = Math.max(...tracks.map((x) => x.id)) + 1;
	let needsU64 = !isU32(creationTime) || !isU32(duration);
	let u32OrU64 = needsU64 ? u64 : u32;
	return fullBox("mvhd", +needsU64, 0, [
		u32OrU64(creationTime),
		u32OrU64(creationTime),
		u32(GLOBAL_TIMESCALE),
		u32OrU64(duration),
		fixed_16_16(1),
		fixed_8_8(1),
		Array(10).fill(0),
		matrixToBytes(IDENTITY_MATRIX),
		Array(24).fill(0),
		u32(nextTrackId)
	]);
};
var trak = (track, creationTime) => box("trak", null, [tkhd(track, creationTime), mdia(track, creationTime)]);
var tkhd = (track, creationTime) => {
	let lastSample = lastPresentedSample(track.samples);
	let durationInGlobalTimescale = intoTimescale(lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0, GLOBAL_TIMESCALE);
	let needsU64 = !isU32(creationTime) || !isU32(durationInGlobalTimescale);
	let u32OrU64 = needsU64 ? u64 : u32;
	let matrix;
	if (track.info.type === "video") matrix = typeof track.info.rotation === "number" ? rotationMatrix(track.info.rotation) : track.info.rotation;
	else matrix = IDENTITY_MATRIX;
	return fullBox("tkhd", +needsU64, 3, [
		u32OrU64(creationTime),
		u32OrU64(creationTime),
		u32(track.id),
		u32(0),
		u32OrU64(durationInGlobalTimescale),
		Array(8).fill(0),
		u16(0),
		u16(0),
		fixed_8_8(track.info.type === "audio" ? 1 : 0),
		u16(0),
		matrixToBytes(matrix),
		fixed_16_16(track.info.type === "video" ? track.info.width : 0),
		fixed_16_16(track.info.type === "video" ? track.info.height : 0)
	]);
};
var mdia = (track, creationTime) => box("mdia", null, [
	mdhd(track, creationTime),
	hdlr(track.info.type === "video" ? "vide" : "soun"),
	minf(track)
]);
var mdhd = (track, creationTime) => {
	let lastSample = lastPresentedSample(track.samples);
	let localDuration = intoTimescale(lastSample ? lastSample.presentationTimestamp + lastSample.duration : 0, track.timescale);
	let needsU64 = !isU32(creationTime) || !isU32(localDuration);
	let u32OrU64 = needsU64 ? u64 : u32;
	return fullBox("mdhd", +needsU64, 0, [
		u32OrU64(creationTime),
		u32OrU64(creationTime),
		u32(track.timescale),
		u32OrU64(localDuration),
		u16(21956),
		u16(0)
	]);
};
var hdlr = (componentSubtype) => fullBox("hdlr", 0, 0, [
	ascii("mhlr"),
	ascii(componentSubtype),
	u32(0),
	u32(0),
	u32(0),
	ascii("mp4-muxer-hdlr", true)
]);
var minf = (track) => box("minf", null, [
	track.info.type === "video" ? vmhd() : smhd(),
	dinf(),
	stbl(track)
]);
var vmhd = () => fullBox("vmhd", 0, 1, [
	u16(0),
	u16(0),
	u16(0),
	u16(0)
]);
var smhd = () => fullBox("smhd", 0, 0, [u16(0), u16(0)]);
var dinf = () => box("dinf", null, [dref()]);
var dref = () => fullBox("dref", 0, 0, [u32(1)], [url()]);
var url = () => fullBox("url ", 0, 1);
var stbl = (track) => {
	const needsCtts = track.compositionTimeOffsetTable.length > 1 || track.compositionTimeOffsetTable.some((x) => x.sampleCompositionTimeOffset !== 0);
	return box("stbl", null, [
		stsd(track),
		stts(track),
		stss(track),
		stsc(track),
		stsz(track),
		stco(track),
		needsCtts ? ctts(track) : null
	]);
};
var stsd = (track) => fullBox("stsd", 0, 0, [u32(1)], [track.info.type === "video" ? videoSampleDescription(VIDEO_CODEC_TO_BOX_NAME[track.info.codec], track) : soundSampleDescription(AUDIO_CODEC_TO_BOX_NAME[track.info.codec], track)]);
var videoSampleDescription = (compressionType, track) => box(compressionType, [
	Array(6).fill(0),
	u16(1),
	u16(0),
	u16(0),
	Array(12).fill(0),
	u16(track.info.width),
	u16(track.info.height),
	u32(4718592),
	u32(4718592),
	u32(0),
	u16(1),
	Array(32).fill(0),
	u16(24),
	i16(65535)
], [VIDEO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track), track.info.decoderConfig.colorSpace ? colr(track) : null]);
var COLOR_PRIMARIES_MAP = {
	"bt709": 1,
	"bt470bg": 5,
	"smpte170m": 6
};
var TRANSFER_CHARACTERISTICS_MAP = {
	"bt709": 1,
	"smpte170m": 6,
	"iec61966-2-1": 13
};
var MATRIX_COEFFICIENTS_MAP = {
	"rgb": 0,
	"bt709": 1,
	"bt470bg": 5,
	"smpte170m": 6
};
var colr = (track) => box("colr", [
	ascii("nclx"),
	u16(COLOR_PRIMARIES_MAP[track.info.decoderConfig.colorSpace.primaries]),
	u16(TRANSFER_CHARACTERISTICS_MAP[track.info.decoderConfig.colorSpace.transfer]),
	u16(MATRIX_COEFFICIENTS_MAP[track.info.decoderConfig.colorSpace.matrix]),
	u8((track.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7)
]);
var avcC = (track) => track.info.decoderConfig && box("avcC", [...new Uint8Array(track.info.decoderConfig.description)]);
var hvcC = (track) => track.info.decoderConfig && box("hvcC", [...new Uint8Array(track.info.decoderConfig.description)]);
var vpcC = (track) => {
	if (!track.info.decoderConfig) return null;
	let decoderConfig = track.info.decoderConfig;
	if (!decoderConfig.colorSpace) throw new Error(`'colorSpace' is required in the decoder config for VP9.`);
	let parts = decoderConfig.codec.split(".");
	let profile = Number(parts[1]);
	let level = Number(parts[2]);
	let thirdByte = (Number(parts[3]) << 4) + 0 + Number(decoderConfig.colorSpace.fullRange);
	return fullBox("vpcC", 1, 0, [
		u8(profile),
		u8(level),
		u8(thirdByte),
		u8(2),
		u8(2),
		u8(2),
		u16(0)
	]);
};
var av1C = () => {
	return box("av1C", [
		129,
		0,
		0,
		0
	]);
};
var soundSampleDescription = (compressionType, track) => box(compressionType, [
	Array(6).fill(0),
	u16(1),
	u16(0),
	u16(0),
	u32(0),
	u16(track.info.numberOfChannels),
	u16(16),
	u16(0),
	u16(0),
	fixed_16_16(track.info.sampleRate)
], [AUDIO_CODEC_TO_CONFIGURATION_BOX[track.info.codec](track)]);
var esds = (track) => {
	let description = new Uint8Array(track.info.decoderConfig.description);
	return fullBox("esds", 0, 0, [
		u32(58753152),
		u8(32 + description.byteLength),
		u16(1),
		u8(0),
		u32(75530368),
		u8(18 + description.byteLength),
		u8(64),
		u8(21),
		u24(0),
		u32(130071),
		u32(130071),
		u32(92307584),
		u8(description.byteLength),
		...description,
		u32(109084800),
		u8(1),
		u8(2)
	]);
};
var dOps = (track) => {
	let preskip = 3840;
	let gain = 0;
	const description = track.info.decoderConfig?.description;
	if (description) {
		if (description.byteLength < 18) throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");
		const view2 = ArrayBuffer.isView(description) ? new DataView(description.buffer, description.byteOffset, description.byteLength) : new DataView(description);
		preskip = view2.getUint16(10, true);
		gain = view2.getInt16(14, true);
	}
	return box("dOps", [
		u8(0),
		u8(track.info.numberOfChannels),
		u16(preskip),
		u32(track.info.sampleRate),
		fixed_8_8(gain),
		u8(0)
	]);
};
var stts = (track) => {
	return fullBox("stts", 0, 0, [u32(track.timeToSampleTable.length), track.timeToSampleTable.map((x) => [u32(x.sampleCount), u32(x.sampleDelta)])]);
};
var stss = (track) => {
	if (track.samples.every((x) => x.type === "key")) return null;
	let keySamples = [...track.samples.entries()].filter(([, sample]) => sample.type === "key");
	return fullBox("stss", 0, 0, [u32(keySamples.length), keySamples.map(([index]) => u32(index + 1))]);
};
var stsc = (track) => {
	return fullBox("stsc", 0, 0, [u32(track.compactlyCodedChunkTable.length), track.compactlyCodedChunkTable.map((x) => [
		u32(x.firstChunk),
		u32(x.samplesPerChunk),
		u32(1)
	])]);
};
var stsz = (track) => fullBox("stsz", 0, 0, [
	u32(0),
	u32(track.samples.length),
	track.samples.map((x) => u32(x.size))
]);
var stco = (track) => {
	if (track.finalizedChunks.length > 0 && last(track.finalizedChunks).offset >= 2 ** 32) return fullBox("co64", 0, 0, [u32(track.finalizedChunks.length), track.finalizedChunks.map((x) => u64(x.offset))]);
	return fullBox("stco", 0, 0, [u32(track.finalizedChunks.length), track.finalizedChunks.map((x) => u32(x.offset))]);
};
var ctts = (track) => {
	return fullBox("ctts", 0, 0, [u32(track.compositionTimeOffsetTable.length), track.compositionTimeOffsetTable.map((x) => [u32(x.sampleCount), u32(x.sampleCompositionTimeOffset)])]);
};
var mvex = (tracks) => {
	return box("mvex", null, tracks.map(trex));
};
var trex = (track) => {
	return fullBox("trex", 0, 0, [
		u32(track.id),
		u32(1),
		u32(0),
		u32(0),
		u32(0)
	]);
};
var moof = (sequenceNumber, tracks) => {
	return box("moof", null, [mfhd(sequenceNumber), ...tracks.map(traf)]);
};
var mfhd = (sequenceNumber) => {
	return fullBox("mfhd", 0, 0, [u32(sequenceNumber)]);
};
var fragmentSampleFlags = (sample) => {
	let byte1 = 0;
	let byte2 = 0;
	let sampleIsDifferenceSample = sample.type === "delta";
	byte2 |= +sampleIsDifferenceSample;
	if (sampleIsDifferenceSample) byte1 |= 1;
	else byte1 |= 2;
	return byte1 << 24 | byte2 << 16 | 0;
};
var traf = (track) => {
	return box("traf", null, [
		tfhd(track),
		tfdt(track),
		trun(track)
	]);
};
var tfhd = (track) => {
	let tfFlags = 0;
	tfFlags |= 8;
	tfFlags |= 16;
	tfFlags |= 32;
	tfFlags |= 131072;
	let referenceSample = track.currentChunk.samples[1] ?? track.currentChunk.samples[0];
	let referenceSampleInfo = {
		duration: referenceSample.timescaleUnitsToNextSample,
		size: referenceSample.size,
		flags: fragmentSampleFlags(referenceSample)
	};
	return fullBox("tfhd", 0, tfFlags, [
		u32(track.id),
		u32(referenceSampleInfo.duration),
		u32(referenceSampleInfo.size),
		u32(referenceSampleInfo.flags)
	]);
};
var tfdt = (track) => {
	return fullBox("tfdt", 1, 0, [u64(intoTimescale(track.currentChunk.startTimestamp, track.timescale))]);
};
var trun = (track) => {
	let allSampleDurations = track.currentChunk.samples.map((x) => x.timescaleUnitsToNextSample);
	let allSampleSizes = track.currentChunk.samples.map((x) => x.size);
	let allSampleFlags = track.currentChunk.samples.map(fragmentSampleFlags);
	let allSampleCompositionTimeOffsets = track.currentChunk.samples.map((x) => intoTimescale(x.presentationTimestamp - x.decodeTimestamp, track.timescale));
	let uniqueSampleDurations = new Set(allSampleDurations);
	let uniqueSampleSizes = new Set(allSampleSizes);
	let uniqueSampleFlags = new Set(allSampleFlags);
	let uniqueSampleCompositionTimeOffsets = new Set(allSampleCompositionTimeOffsets);
	let firstSampleFlagsPresent = uniqueSampleFlags.size === 2 && allSampleFlags[0] !== allSampleFlags[1];
	let sampleDurationPresent = uniqueSampleDurations.size > 1;
	let sampleSizePresent = uniqueSampleSizes.size > 1;
	let sampleFlagsPresent = !firstSampleFlagsPresent && uniqueSampleFlags.size > 1;
	let sampleCompositionTimeOffsetsPresent = uniqueSampleCompositionTimeOffsets.size > 1 || [...uniqueSampleCompositionTimeOffsets].some((x) => x !== 0);
	let flags = 0;
	flags |= 1;
	flags |= 4 * +firstSampleFlagsPresent;
	flags |= 256 * +sampleDurationPresent;
	flags |= 512 * +sampleSizePresent;
	flags |= 1024 * +sampleFlagsPresent;
	flags |= 2048 * +sampleCompositionTimeOffsetsPresent;
	return fullBox("trun", 1, flags, [
		u32(track.currentChunk.samples.length),
		u32(track.currentChunk.offset - track.currentChunk.moofOffset || 0),
		firstSampleFlagsPresent ? u32(allSampleFlags[0]) : [],
		track.currentChunk.samples.map((_, i) => [
			sampleDurationPresent ? u32(allSampleDurations[i]) : [],
			sampleSizePresent ? u32(allSampleSizes[i]) : [],
			sampleFlagsPresent ? u32(allSampleFlags[i]) : [],
			sampleCompositionTimeOffsetsPresent ? i32(allSampleCompositionTimeOffsets[i]) : []
		])
	]);
};
var mfra = (tracks) => {
	return box("mfra", null, [...tracks.map(tfra), mfro()]);
};
var tfra = (track, trackIndex) => {
	return fullBox("tfra", 1, 0, [
		u32(track.id),
		u32(63),
		u32(track.finalizedChunks.length),
		track.finalizedChunks.map((chunk) => [
			u64(intoTimescale(chunk.startTimestamp, track.timescale)),
			u64(chunk.moofOffset),
			u32(trackIndex + 1),
			u32(1),
			u32(1)
		])
	]);
};
var mfro = () => {
	return fullBox("mfro", 0, 0, [u32(0)]);
};
var VIDEO_CODEC_TO_BOX_NAME = {
	"avc": "avc1",
	"hevc": "hvc1",
	"vp9": "vp09",
	"av1": "av01"
};
var VIDEO_CODEC_TO_CONFIGURATION_BOX = {
	"avc": avcC,
	"hevc": hvcC,
	"vp9": vpcC,
	"av1": av1C
};
var AUDIO_CODEC_TO_BOX_NAME = {
	"aac": "mp4a",
	"opus": "Opus"
};
var AUDIO_CODEC_TO_CONFIGURATION_BOX = {
	"aac": esds,
	"opus": dOps
};
var Target = class {};
var ArrayBufferTarget = class extends Target {
	constructor() {
		super(...arguments);
		this.buffer = null;
	}
};
var StreamTarget = class extends Target {
	constructor(options) {
		super();
		this.options = options;
		if (typeof options !== "object") throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");
		if (options.onData) {
			if (typeof options.onData !== "function") throw new TypeError("options.onData, when provided, must be a function.");
			if (options.onData.length < 2) throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.");
		}
		if (options.chunked !== void 0 && typeof options.chunked !== "boolean") throw new TypeError("options.chunked, when provided, must be a boolean.");
		if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize < 1024)) throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.");
	}
};
var FileSystemWritableFileStreamTarget = class extends Target {
	constructor(stream, options) {
		super();
		this.stream = stream;
		this.options = options;
		if (!(stream instanceof FileSystemWritableFileStream)) throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");
		if (options !== void 0 && typeof options !== "object") throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");
		if (options) {
			if (options.chunkSize !== void 0 && (!Number.isInteger(options.chunkSize) || options.chunkSize <= 0)) throw new TypeError("options.chunkSize, when provided, must be a positive integer");
		}
	}
};
var _helper;
var _helperView;
var Writer = class {
	constructor() {
		this.pos = 0;
		__privateAdd(this, _helper, /* @__PURE__ */ new Uint8Array(8));
		__privateAdd(this, _helperView, new DataView(__privateGet(this, _helper).buffer));
		/**
		* Stores the position from the start of the file to where boxes elements have been written. This is used to
		* rewrite/edit elements that were already added before, and to measure sizes of things.
		*/
		this.offsets = /* @__PURE__ */ new WeakMap();
	}
	/** Sets the current position for future writes to a new one. */
	seek(newPos) {
		this.pos = newPos;
	}
	writeU32(value) {
		__privateGet(this, _helperView).setUint32(0, value, false);
		this.write(__privateGet(this, _helper).subarray(0, 4));
	}
	writeU64(value) {
		__privateGet(this, _helperView).setUint32(0, Math.floor(value / 2 ** 32), false);
		__privateGet(this, _helperView).setUint32(4, value, false);
		this.write(__privateGet(this, _helper).subarray(0, 8));
	}
	writeAscii(text) {
		for (let i = 0; i < text.length; i++) {
			__privateGet(this, _helperView).setUint8(i % 8, text.charCodeAt(i));
			if (i % 8 === 7) this.write(__privateGet(this, _helper));
		}
		if (text.length % 8 !== 0) this.write(__privateGet(this, _helper).subarray(0, text.length % 8));
	}
	writeBox(box2) {
		this.offsets.set(box2, this.pos);
		if (box2.contents && !box2.children) {
			this.writeBoxHeader(box2, box2.size ?? box2.contents.byteLength + 8);
			this.write(box2.contents);
		} else {
			let startPos = this.pos;
			this.writeBoxHeader(box2, 0);
			if (box2.contents) this.write(box2.contents);
			if (box2.children) {
				for (let child of box2.children) if (child) this.writeBox(child);
			}
			let endPos = this.pos;
			let size = box2.size ?? endPos - startPos;
			this.seek(startPos);
			this.writeBoxHeader(box2, size);
			this.seek(endPos);
		}
	}
	writeBoxHeader(box2, size) {
		this.writeU32(box2.largeSize ? 1 : size);
		this.writeAscii(box2.type);
		if (box2.largeSize) this.writeU64(size);
	}
	measureBoxHeader(box2) {
		return 8 + (box2.largeSize ? 8 : 0);
	}
	patchBox(box2) {
		let endPos = this.pos;
		this.seek(this.offsets.get(box2));
		this.writeBox(box2);
		this.seek(endPos);
	}
	measureBox(box2) {
		if (box2.contents && !box2.children) return this.measureBoxHeader(box2) + box2.contents.byteLength;
		else {
			let result = this.measureBoxHeader(box2);
			if (box2.contents) result += box2.contents.byteLength;
			if (box2.children) {
				for (let child of box2.children) if (child) result += this.measureBox(child);
			}
			return result;
		}
	}
};
_helper = /* @__PURE__ */ new WeakMap();
_helperView = /* @__PURE__ */ new WeakMap();
var _target;
var _buffer;
var _bytes;
var _maxPos;
var _ensureSize;
var ensureSize_fn;
var ArrayBufferTargetWriter = class extends Writer {
	constructor(target) {
		super();
		__privateAdd(this, _ensureSize);
		__privateAdd(this, _target, void 0);
		__privateAdd(this, _buffer, /* @__PURE__ */ new ArrayBuffer(2 ** 16));
		__privateAdd(this, _bytes, new Uint8Array(__privateGet(this, _buffer)));
		__privateAdd(this, _maxPos, 0);
		__privateSet(this, _target, target);
	}
	write(data) {
		__privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos + data.byteLength);
		__privateGet(this, _bytes).set(data, this.pos);
		this.pos += data.byteLength;
		__privateSet(this, _maxPos, Math.max(__privateGet(this, _maxPos), this.pos));
	}
	finalize() {
		__privateMethod(this, _ensureSize, ensureSize_fn).call(this, this.pos);
		__privateGet(this, _target).buffer = __privateGet(this, _buffer).slice(0, Math.max(__privateGet(this, _maxPos), this.pos));
	}
};
_target = /* @__PURE__ */ new WeakMap();
_buffer = /* @__PURE__ */ new WeakMap();
_bytes = /* @__PURE__ */ new WeakMap();
_maxPos = /* @__PURE__ */ new WeakMap();
_ensureSize = /* @__PURE__ */ new WeakSet();
ensureSize_fn = function(size) {
	let newLength = __privateGet(this, _buffer).byteLength;
	while (newLength < size) newLength *= 2;
	if (newLength === __privateGet(this, _buffer).byteLength) return;
	let newBuffer = new ArrayBuffer(newLength);
	let newBytes = new Uint8Array(newBuffer);
	newBytes.set(__privateGet(this, _bytes), 0);
	__privateSet(this, _buffer, newBuffer);
	__privateSet(this, _bytes, newBytes);
};
var DEFAULT_CHUNK_SIZE = 2 ** 24;
var MAX_CHUNKS_AT_ONCE = 2;
var _target2;
var _sections;
var _chunked;
var _chunkSize;
var _chunks;
var _writeDataIntoChunks;
var writeDataIntoChunks_fn;
var _insertSectionIntoChunk;
var insertSectionIntoChunk_fn;
var _createChunk;
var createChunk_fn;
var _flushChunks;
var flushChunks_fn;
var StreamTargetWriter = class extends Writer {
	constructor(target) {
		super();
		__privateAdd(this, _writeDataIntoChunks);
		__privateAdd(this, _insertSectionIntoChunk);
		__privateAdd(this, _createChunk);
		__privateAdd(this, _flushChunks);
		__privateAdd(this, _target2, void 0);
		__privateAdd(this, _sections, []);
		__privateAdd(this, _chunked, void 0);
		__privateAdd(this, _chunkSize, void 0);
		/**
		* The data is divided up into fixed-size chunks, whose contents are first filled in RAM and then flushed out.
		* A chunk is flushed if all of its contents have been written.
		*/
		__privateAdd(this, _chunks, []);
		__privateSet(this, _target2, target);
		__privateSet(this, _chunked, target.options?.chunked ?? false);
		__privateSet(this, _chunkSize, target.options?.chunkSize ?? DEFAULT_CHUNK_SIZE);
	}
	write(data) {
		__privateGet(this, _sections).push({
			data: data.slice(),
			start: this.pos
		});
		this.pos += data.byteLength;
	}
	flush() {
		if (__privateGet(this, _sections).length === 0) return;
		let chunks = [];
		let sorted = [...__privateGet(this, _sections)].sort((a, b) => a.start - b.start);
		chunks.push({
			start: sorted[0].start,
			size: sorted[0].data.byteLength
		});
		for (let i = 1; i < sorted.length; i++) {
			let lastChunk = chunks[chunks.length - 1];
			let section = sorted[i];
			if (section.start <= lastChunk.start + lastChunk.size) lastChunk.size = Math.max(lastChunk.size, section.start + section.data.byteLength - lastChunk.start);
			else chunks.push({
				start: section.start,
				size: section.data.byteLength
			});
		}
		for (let chunk of chunks) {
			chunk.data = new Uint8Array(chunk.size);
			for (let section of __privateGet(this, _sections)) if (chunk.start <= section.start && section.start < chunk.start + chunk.size) chunk.data.set(section.data, section.start - chunk.start);
			if (__privateGet(this, _chunked)) {
				__privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, chunk.data, chunk.start);
				__privateMethod(this, _flushChunks, flushChunks_fn).call(this);
			} else __privateGet(this, _target2).options.onData?.(chunk.data, chunk.start);
		}
		__privateGet(this, _sections).length = 0;
	}
	finalize() {
		if (__privateGet(this, _chunked)) __privateMethod(this, _flushChunks, flushChunks_fn).call(this, true);
	}
};
_target2 = /* @__PURE__ */ new WeakMap();
_sections = /* @__PURE__ */ new WeakMap();
_chunked = /* @__PURE__ */ new WeakMap();
_chunkSize = /* @__PURE__ */ new WeakMap();
_chunks = /* @__PURE__ */ new WeakMap();
_writeDataIntoChunks = /* @__PURE__ */ new WeakSet();
writeDataIntoChunks_fn = function(data, position) {
	let chunkIndex = __privateGet(this, _chunks).findIndex((x) => x.start <= position && position < x.start + __privateGet(this, _chunkSize));
	if (chunkIndex === -1) chunkIndex = __privateMethod(this, _createChunk, createChunk_fn).call(this, position);
	let chunk = __privateGet(this, _chunks)[chunkIndex];
	let relativePosition = position - chunk.start;
	let toWrite = data.subarray(0, Math.min(__privateGet(this, _chunkSize) - relativePosition, data.byteLength));
	chunk.data.set(toWrite, relativePosition);
	let section = {
		start: relativePosition,
		end: relativePosition + toWrite.byteLength
	};
	__privateMethod(this, _insertSectionIntoChunk, insertSectionIntoChunk_fn).call(this, chunk, section);
	if (chunk.written[0].start === 0 && chunk.written[0].end === __privateGet(this, _chunkSize)) chunk.shouldFlush = true;
	if (__privateGet(this, _chunks).length > MAX_CHUNKS_AT_ONCE) {
		for (let i = 0; i < __privateGet(this, _chunks).length - 1; i++) __privateGet(this, _chunks)[i].shouldFlush = true;
		__privateMethod(this, _flushChunks, flushChunks_fn).call(this);
	}
	if (toWrite.byteLength < data.byteLength) __privateMethod(this, _writeDataIntoChunks, writeDataIntoChunks_fn).call(this, data.subarray(toWrite.byteLength), position + toWrite.byteLength);
};
_insertSectionIntoChunk = /* @__PURE__ */ new WeakSet();
insertSectionIntoChunk_fn = function(chunk, section) {
	let low = 0;
	let high = chunk.written.length - 1;
	let index = -1;
	while (low <= high) {
		let mid = Math.floor(low + (high - low + 1) / 2);
		if (chunk.written[mid].start <= section.start) {
			low = mid + 1;
			index = mid;
		} else high = mid - 1;
	}
	chunk.written.splice(index + 1, 0, section);
	if (index === -1 || chunk.written[index].end < section.start) index++;
	while (index < chunk.written.length - 1 && chunk.written[index].end >= chunk.written[index + 1].start) {
		chunk.written[index].end = Math.max(chunk.written[index].end, chunk.written[index + 1].end);
		chunk.written.splice(index + 1, 1);
	}
};
_createChunk = /* @__PURE__ */ new WeakSet();
createChunk_fn = function(includesPosition) {
	let chunk = {
		start: Math.floor(includesPosition / __privateGet(this, _chunkSize)) * __privateGet(this, _chunkSize),
		data: new Uint8Array(__privateGet(this, _chunkSize)),
		written: [],
		shouldFlush: false
	};
	__privateGet(this, _chunks).push(chunk);
	__privateGet(this, _chunks).sort((a, b) => a.start - b.start);
	return __privateGet(this, _chunks).indexOf(chunk);
};
_flushChunks = /* @__PURE__ */ new WeakSet();
flushChunks_fn = function(force = false) {
	for (let i = 0; i < __privateGet(this, _chunks).length; i++) {
		let chunk = __privateGet(this, _chunks)[i];
		if (!chunk.shouldFlush && !force) continue;
		for (let section of chunk.written) __privateGet(this, _target2).options.onData?.(chunk.data.subarray(section.start, section.end), chunk.start + section.start);
		__privateGet(this, _chunks).splice(i--, 1);
	}
};
var FileSystemWritableFileStreamTargetWriter = class extends StreamTargetWriter {
	constructor(target) {
		super(new StreamTarget({
			onData: (data, position) => target.stream.write({
				type: "write",
				data,
				position
			}),
			chunked: true,
			chunkSize: target.options?.chunkSize
		}));
	}
};
var GLOBAL_TIMESCALE = 1e3;
var SUPPORTED_VIDEO_CODECS = [
	"avc",
	"hevc",
	"vp9",
	"av1"
];
var SUPPORTED_AUDIO_CODECS = ["aac", "opus"];
var TIMESTAMP_OFFSET = 2082844800;
var FIRST_TIMESTAMP_BEHAVIORS = [
	"strict",
	"offset",
	"cross-track-offset"
];
var _options;
var _writer;
var _ftypSize;
var _mdat;
var _videoTrack;
var _audioTrack;
var _creationTime;
var _finalizedChunks;
var _nextFragmentNumber;
var _videoSampleQueue;
var _audioSampleQueue;
var _finalized;
var _validateOptions;
var validateOptions_fn;
var _writeHeader;
var writeHeader_fn;
var _computeMoovSizeUpperBound;
var computeMoovSizeUpperBound_fn;
var _prepareTracks;
var prepareTracks_fn;
var _generateMpeg4AudioSpecificConfig;
var generateMpeg4AudioSpecificConfig_fn;
var _createSampleForTrack;
var createSampleForTrack_fn;
var _addSampleToTrack;
var addSampleToTrack_fn;
var _validateTimestamp;
var validateTimestamp_fn;
var _finalizeCurrentChunk;
var finalizeCurrentChunk_fn;
var _finalizeFragment;
var finalizeFragment_fn;
var _maybeFlushStreamingTargetWriter;
var maybeFlushStreamingTargetWriter_fn;
var _ensureNotFinalized;
var ensureNotFinalized_fn;
var Muxer = class {
	constructor(options) {
		__privateAdd(this, _validateOptions);
		__privateAdd(this, _writeHeader);
		__privateAdd(this, _computeMoovSizeUpperBound);
		__privateAdd(this, _prepareTracks);
		__privateAdd(this, _generateMpeg4AudioSpecificConfig);
		__privateAdd(this, _createSampleForTrack);
		__privateAdd(this, _addSampleToTrack);
		__privateAdd(this, _validateTimestamp);
		__privateAdd(this, _finalizeCurrentChunk);
		__privateAdd(this, _finalizeFragment);
		__privateAdd(this, _maybeFlushStreamingTargetWriter);
		__privateAdd(this, _ensureNotFinalized);
		__privateAdd(this, _options, void 0);
		__privateAdd(this, _writer, void 0);
		__privateAdd(this, _ftypSize, void 0);
		__privateAdd(this, _mdat, void 0);
		__privateAdd(this, _videoTrack, null);
		__privateAdd(this, _audioTrack, null);
		__privateAdd(this, _creationTime, Math.floor(Date.now() / 1e3) + TIMESTAMP_OFFSET);
		__privateAdd(this, _finalizedChunks, []);
		__privateAdd(this, _nextFragmentNumber, 1);
		__privateAdd(this, _videoSampleQueue, []);
		__privateAdd(this, _audioSampleQueue, []);
		__privateAdd(this, _finalized, false);
		__privateMethod(this, _validateOptions, validateOptions_fn).call(this, options);
		options.video = deepClone(options.video);
		options.audio = deepClone(options.audio);
		options.fastStart = deepClone(options.fastStart);
		this.target = options.target;
		__privateSet(this, _options, {
			firstTimestampBehavior: "strict",
			...options
		});
		if (options.target instanceof ArrayBufferTarget) __privateSet(this, _writer, new ArrayBufferTargetWriter(options.target));
		else if (options.target instanceof StreamTarget) __privateSet(this, _writer, new StreamTargetWriter(options.target));
		else if (options.target instanceof FileSystemWritableFileStreamTarget) __privateSet(this, _writer, new FileSystemWritableFileStreamTargetWriter(options.target));
		else throw new Error(`Invalid target: ${options.target}`);
		__privateMethod(this, _prepareTracks, prepareTracks_fn).call(this);
		__privateMethod(this, _writeHeader, writeHeader_fn).call(this);
	}
	addVideoChunk(sample, meta, timestamp, compositionTimeOffset) {
		if (!(sample instanceof EncodedVideoChunk)) throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");
		if (meta && typeof meta !== "object") throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");
		if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");
		if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");
		let data = new Uint8Array(sample.byteLength);
		sample.copyTo(data);
		this.addVideoChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta, compositionTimeOffset);
	}
	addVideoChunkRaw(data, type, timestamp, duration, meta, compositionTimeOffset) {
		if (!(data instanceof Uint8Array)) throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");
		if (type !== "key" && type !== "delta") throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");
		if (!Number.isFinite(timestamp) || timestamp < 0) throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");
		if (!Number.isFinite(duration) || duration < 0) throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");
		if (meta && typeof meta !== "object") throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");
		if (compositionTimeOffset !== void 0 && !Number.isFinite(compositionTimeOffset)) throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");
		__privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
		if (!__privateGet(this, _options).video) throw new Error("No video track declared.");
		if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _videoTrack).samples.length === __privateGet(this, _options).fastStart.expectedVideoChunks) throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedVideoChunks}).`);
		let videoSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _videoTrack), data, type, timestamp, duration, meta, compositionTimeOffset);
		if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _audioTrack)) {
			while (__privateGet(this, _audioSampleQueue).length > 0 && __privateGet(this, _audioSampleQueue)[0].decodeTimestamp <= videoSample.decodeTimestamp) {
				let audioSample = __privateGet(this, _audioSampleQueue).shift();
				__privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
			}
			if (videoSample.decodeTimestamp <= __privateGet(this, _audioTrack).lastDecodeTimestamp) __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
			else __privateGet(this, _videoSampleQueue).push(videoSample);
		} else __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
	}
	addAudioChunk(sample, meta, timestamp) {
		if (!(sample instanceof EncodedAudioChunk)) throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");
		if (meta && typeof meta !== "object") throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");
		if (timestamp !== void 0 && (!Number.isFinite(timestamp) || timestamp < 0)) throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");
		let data = new Uint8Array(sample.byteLength);
		sample.copyTo(data);
		this.addAudioChunkRaw(data, sample.type, timestamp ?? sample.timestamp, sample.duration, meta);
	}
	addAudioChunkRaw(data, type, timestamp, duration, meta) {
		if (!(data instanceof Uint8Array)) throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");
		if (type !== "key" && type !== "delta") throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");
		if (!Number.isFinite(timestamp) || timestamp < 0) throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");
		if (!Number.isFinite(duration) || duration < 0) throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");
		if (meta && typeof meta !== "object") throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");
		__privateMethod(this, _ensureNotFinalized, ensureNotFinalized_fn).call(this);
		if (!__privateGet(this, _options).audio) throw new Error("No audio track declared.");
		if (typeof __privateGet(this, _options).fastStart === "object" && __privateGet(this, _audioTrack).samples.length === __privateGet(this, _options).fastStart.expectedAudioChunks) throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${__privateGet(this, _options).fastStart.expectedAudioChunks}).`);
		let audioSample = __privateMethod(this, _createSampleForTrack, createSampleForTrack_fn).call(this, __privateGet(this, _audioTrack), data, type, timestamp, duration, meta);
		if (__privateGet(this, _options).fastStart === "fragmented" && __privateGet(this, _videoTrack)) {
			while (__privateGet(this, _videoSampleQueue).length > 0 && __privateGet(this, _videoSampleQueue)[0].decodeTimestamp <= audioSample.decodeTimestamp) {
				let videoSample = __privateGet(this, _videoSampleQueue).shift();
				__privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
			}
			if (audioSample.decodeTimestamp <= __privateGet(this, _videoTrack).lastDecodeTimestamp) __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
			else __privateGet(this, _audioSampleQueue).push(audioSample);
		} else __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
	}
	/** Finalizes the file, making it ready for use. Must be called after all video and audio chunks have been added. */
	finalize() {
		if (__privateGet(this, _finalized)) throw new Error("Cannot finalize a muxer more than once.");
		if (__privateGet(this, _options).fastStart === "fragmented") {
			for (let videoSample of __privateGet(this, _videoSampleQueue)) __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _videoTrack), videoSample);
			for (let audioSample of __privateGet(this, _audioSampleQueue)) __privateMethod(this, _addSampleToTrack, addSampleToTrack_fn).call(this, __privateGet(this, _audioTrack), audioSample);
			__privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this, false);
		} else {
			if (__privateGet(this, _videoTrack)) __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _videoTrack));
			if (__privateGet(this, _audioTrack)) __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, __privateGet(this, _audioTrack));
		}
		let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter(Boolean);
		if (__privateGet(this, _options).fastStart === "in-memory") {
			let mdatSize;
			for (let i = 0; i < 2; i++) {
				let movieBox2 = moov(tracks, __privateGet(this, _creationTime));
				let movieBoxSize = __privateGet(this, _writer).measureBox(movieBox2);
				mdatSize = __privateGet(this, _writer).measureBox(__privateGet(this, _mdat));
				let currentChunkPos = __privateGet(this, _writer).pos + movieBoxSize + mdatSize;
				for (let chunk of __privateGet(this, _finalizedChunks)) {
					chunk.offset = currentChunkPos;
					for (let { data } of chunk.samples) {
						currentChunkPos += data.byteLength;
						mdatSize += data.byteLength;
					}
				}
				if (currentChunkPos < 2 ** 32) break;
				if (mdatSize >= 2 ** 32) __privateGet(this, _mdat).largeSize = true;
			}
			let movieBox = moov(tracks, __privateGet(this, _creationTime));
			__privateGet(this, _writer).writeBox(movieBox);
			__privateGet(this, _mdat).size = mdatSize;
			__privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
			for (let chunk of __privateGet(this, _finalizedChunks)) for (let sample of chunk.samples) {
				__privateGet(this, _writer).write(sample.data);
				sample.data = null;
			}
		} else if (__privateGet(this, _options).fastStart === "fragmented") {
			let startPos = __privateGet(this, _writer).pos;
			let mfraBox = mfra(tracks);
			__privateGet(this, _writer).writeBox(mfraBox);
			let mfraBoxSize = __privateGet(this, _writer).pos - startPos;
			__privateGet(this, _writer).seek(__privateGet(this, _writer).pos - 4);
			__privateGet(this, _writer).writeU32(mfraBoxSize);
		} else {
			let mdatPos = __privateGet(this, _writer).offsets.get(__privateGet(this, _mdat));
			let mdatSize = __privateGet(this, _writer).pos - mdatPos;
			__privateGet(this, _mdat).size = mdatSize;
			__privateGet(this, _mdat).largeSize = mdatSize >= 2 ** 32;
			__privateGet(this, _writer).patchBox(__privateGet(this, _mdat));
			let movieBox = moov(tracks, __privateGet(this, _creationTime));
			if (typeof __privateGet(this, _options).fastStart === "object") {
				__privateGet(this, _writer).seek(__privateGet(this, _ftypSize));
				__privateGet(this, _writer).writeBox(movieBox);
				let remainingBytes = mdatPos - __privateGet(this, _writer).pos;
				__privateGet(this, _writer).writeBox(free(remainingBytes));
			} else __privateGet(this, _writer).writeBox(movieBox);
		}
		__privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
		__privateGet(this, _writer).finalize();
		__privateSet(this, _finalized, true);
	}
};
_options = /* @__PURE__ */ new WeakMap();
_writer = /* @__PURE__ */ new WeakMap();
_ftypSize = /* @__PURE__ */ new WeakMap();
_mdat = /* @__PURE__ */ new WeakMap();
_videoTrack = /* @__PURE__ */ new WeakMap();
_audioTrack = /* @__PURE__ */ new WeakMap();
_creationTime = /* @__PURE__ */ new WeakMap();
_finalizedChunks = /* @__PURE__ */ new WeakMap();
_nextFragmentNumber = /* @__PURE__ */ new WeakMap();
_videoSampleQueue = /* @__PURE__ */ new WeakMap();
_audioSampleQueue = /* @__PURE__ */ new WeakMap();
_finalized = /* @__PURE__ */ new WeakMap();
_validateOptions = /* @__PURE__ */ new WeakSet();
validateOptions_fn = function(options) {
	if (typeof options !== "object") throw new TypeError("The muxer requires an options object to be passed to its constructor.");
	if (!(options.target instanceof Target)) throw new TypeError("The target must be provided and an instance of Target.");
	if (options.video) {
		if (!SUPPORTED_VIDEO_CODECS.includes(options.video.codec)) throw new TypeError(`Unsupported video codec: ${options.video.codec}`);
		if (!Number.isInteger(options.video.width) || options.video.width <= 0) throw new TypeError(`Invalid video width: ${options.video.width}. Must be a positive integer.`);
		if (!Number.isInteger(options.video.height) || options.video.height <= 0) throw new TypeError(`Invalid video height: ${options.video.height}. Must be a positive integer.`);
		const videoRotation = options.video.rotation;
		if (typeof videoRotation === "number" && ![
			0,
			90,
			180,
			270
		].includes(videoRotation)) throw new TypeError(`Invalid video rotation: ${videoRotation}. Has to be 0, 90, 180 or 270.`);
		else if (Array.isArray(videoRotation) && (videoRotation.length !== 9 || videoRotation.some((value) => typeof value !== "number"))) throw new TypeError(`Invalid video transformation matrix: ${videoRotation.join()}`);
		if (options.video.frameRate !== void 0 && (!Number.isInteger(options.video.frameRate) || options.video.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${options.video.frameRate}. Must be a positive integer.`);
	}
	if (options.audio) {
		if (!SUPPORTED_AUDIO_CODECS.includes(options.audio.codec)) throw new TypeError(`Unsupported audio codec: ${options.audio.codec}`);
		if (!Number.isInteger(options.audio.numberOfChannels) || options.audio.numberOfChannels <= 0) throw new TypeError(`Invalid number of audio channels: ${options.audio.numberOfChannels}. Must be a positive integer.`);
		if (!Number.isInteger(options.audio.sampleRate) || options.audio.sampleRate <= 0) throw new TypeError(`Invalid audio sample rate: ${options.audio.sampleRate}. Must be a positive integer.`);
	}
	if (options.firstTimestampBehavior && !FIRST_TIMESTAMP_BEHAVIORS.includes(options.firstTimestampBehavior)) throw new TypeError(`Invalid first timestamp behavior: ${options.firstTimestampBehavior}`);
	if (typeof options.fastStart === "object") {
		if (options.video) {
			if (options.fastStart.expectedVideoChunks === void 0) throw new TypeError(`'fastStart' is an object but is missing property 'expectedVideoChunks'.`);
			else if (!Number.isInteger(options.fastStart.expectedVideoChunks) || options.fastStart.expectedVideoChunks < 0) throw new TypeError(`'expectedVideoChunks' must be a non-negative integer.`);
		}
		if (options.audio) {
			if (options.fastStart.expectedAudioChunks === void 0) throw new TypeError(`'fastStart' is an object but is missing property 'expectedAudioChunks'.`);
			else if (!Number.isInteger(options.fastStart.expectedAudioChunks) || options.fastStart.expectedAudioChunks < 0) throw new TypeError(`'expectedAudioChunks' must be a non-negative integer.`);
		}
	} else if (![
		false,
		"in-memory",
		"fragmented"
	].includes(options.fastStart)) throw new TypeError(`'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`);
	if (options.minFragmentDuration !== void 0 && (!Number.isFinite(options.minFragmentDuration) || options.minFragmentDuration < 0)) throw new TypeError(`'minFragmentDuration' must be a non-negative number.`);
};
_writeHeader = /* @__PURE__ */ new WeakSet();
writeHeader_fn = function() {
	__privateGet(this, _writer).writeBox(ftyp({
		holdsAvc: __privateGet(this, _options).video?.codec === "avc",
		fragmented: __privateGet(this, _options).fastStart === "fragmented"
	}));
	__privateSet(this, _ftypSize, __privateGet(this, _writer).pos);
	if (__privateGet(this, _options).fastStart === "in-memory") __privateSet(this, _mdat, mdat(false));
	else if (__privateGet(this, _options).fastStart === "fragmented") {} else {
		if (typeof __privateGet(this, _options).fastStart === "object") {
			let moovSizeUpperBound = __privateMethod(this, _computeMoovSizeUpperBound, computeMoovSizeUpperBound_fn).call(this);
			__privateGet(this, _writer).seek(__privateGet(this, _writer).pos + moovSizeUpperBound);
		}
		__privateSet(this, _mdat, mdat(true));
		__privateGet(this, _writer).writeBox(__privateGet(this, _mdat));
	}
	__privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
};
_computeMoovSizeUpperBound = /* @__PURE__ */ new WeakSet();
computeMoovSizeUpperBound_fn = function() {
	if (typeof __privateGet(this, _options).fastStart !== "object") return;
	let upperBound = 0;
	let sampleCounts = [__privateGet(this, _options).fastStart.expectedVideoChunks, __privateGet(this, _options).fastStart.expectedAudioChunks];
	for (let n of sampleCounts) {
		if (!n) continue;
		upperBound += 8 * Math.ceil(2 / 3 * n);
		upperBound += 4 * n;
		upperBound += 12 * Math.ceil(2 / 3 * n);
		upperBound += 4 * n;
		upperBound += 8 * n;
	}
	upperBound += 4096;
	return upperBound;
};
_prepareTracks = /* @__PURE__ */ new WeakSet();
prepareTracks_fn = function() {
	if (__privateGet(this, _options).video) __privateSet(this, _videoTrack, {
		id: 1,
		info: {
			type: "video",
			codec: __privateGet(this, _options).video.codec,
			width: __privateGet(this, _options).video.width,
			height: __privateGet(this, _options).video.height,
			rotation: __privateGet(this, _options).video.rotation ?? 0,
			decoderConfig: null
		},
		timescale: __privateGet(this, _options).video.frameRate ?? 57600,
		samples: [],
		finalizedChunks: [],
		currentChunk: null,
		firstDecodeTimestamp: void 0,
		lastDecodeTimestamp: -1,
		timeToSampleTable: [],
		compositionTimeOffsetTable: [],
		lastTimescaleUnits: null,
		lastSample: null,
		compactlyCodedChunkTable: []
	});
	if (__privateGet(this, _options).audio) {
		__privateSet(this, _audioTrack, {
			id: __privateGet(this, _options).video ? 2 : 1,
			info: {
				type: "audio",
				codec: __privateGet(this, _options).audio.codec,
				numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
				sampleRate: __privateGet(this, _options).audio.sampleRate,
				decoderConfig: null
			},
			timescale: __privateGet(this, _options).audio.sampleRate,
			samples: [],
			finalizedChunks: [],
			currentChunk: null,
			firstDecodeTimestamp: void 0,
			lastDecodeTimestamp: -1,
			timeToSampleTable: [],
			compositionTimeOffsetTable: [],
			lastTimescaleUnits: null,
			lastSample: null,
			compactlyCodedChunkTable: []
		});
		if (__privateGet(this, _options).audio.codec === "aac") {
			let guessedCodecPrivate = __privateMethod(this, _generateMpeg4AudioSpecificConfig, generateMpeg4AudioSpecificConfig_fn).call(this, 2, __privateGet(this, _options).audio.sampleRate, __privateGet(this, _options).audio.numberOfChannels);
			__privateGet(this, _audioTrack).info.decoderConfig = {
				codec: __privateGet(this, _options).audio.codec,
				description: guessedCodecPrivate,
				numberOfChannels: __privateGet(this, _options).audio.numberOfChannels,
				sampleRate: __privateGet(this, _options).audio.sampleRate
			};
		}
	}
};
_generateMpeg4AudioSpecificConfig = /* @__PURE__ */ new WeakSet();
generateMpeg4AudioSpecificConfig_fn = function(objectType, sampleRate, numberOfChannels) {
	let frequencyIndex = [
		96e3,
		88200,
		64e3,
		48e3,
		44100,
		32e3,
		24e3,
		22050,
		16e3,
		12e3,
		11025,
		8e3,
		7350
	].indexOf(sampleRate);
	let channelConfig = numberOfChannels;
	let configBits = "";
	configBits += objectType.toString(2).padStart(5, "0");
	configBits += frequencyIndex.toString(2).padStart(4, "0");
	if (frequencyIndex === 15) configBits += sampleRate.toString(2).padStart(24, "0");
	configBits += channelConfig.toString(2).padStart(4, "0");
	let paddingLength = Math.ceil(configBits.length / 8) * 8;
	configBits = configBits.padEnd(paddingLength, "0");
	let configBytes = new Uint8Array(configBits.length / 8);
	for (let i = 0; i < configBits.length; i += 8) configBytes[i / 8] = parseInt(configBits.slice(i, i + 8), 2);
	return configBytes;
};
_createSampleForTrack = /* @__PURE__ */ new WeakSet();
createSampleForTrack_fn = function(track, data, type, timestamp, duration, meta, compositionTimeOffset) {
	let presentationTimestampInSeconds = timestamp / 1e6;
	let decodeTimestampInSeconds = (timestamp - (compositionTimeOffset ?? 0)) / 1e6;
	let durationInSeconds = duration / 1e6;
	let adjusted = __privateMethod(this, _validateTimestamp, validateTimestamp_fn).call(this, presentationTimestampInSeconds, decodeTimestampInSeconds, track);
	presentationTimestampInSeconds = adjusted.presentationTimestamp;
	decodeTimestampInSeconds = adjusted.decodeTimestamp;
	if (meta?.decoderConfig) {
		if (track.info.decoderConfig === null) track.info.decoderConfig = meta.decoderConfig;
		else Object.assign(track.info.decoderConfig, meta.decoderConfig);
	}
	return {
		presentationTimestamp: presentationTimestampInSeconds,
		decodeTimestamp: decodeTimestampInSeconds,
		duration: durationInSeconds,
		data,
		size: data.byteLength,
		type,
		timescaleUnitsToNextSample: intoTimescale(durationInSeconds, track.timescale)
	};
};
_addSampleToTrack = /* @__PURE__ */ new WeakSet();
addSampleToTrack_fn = function(track, sample) {
	if (__privateGet(this, _options).fastStart !== "fragmented") track.samples.push(sample);
	const sampleCompositionTimeOffset = intoTimescale(sample.presentationTimestamp - sample.decodeTimestamp, track.timescale);
	if (track.lastTimescaleUnits !== null) {
		let timescaleUnits = intoTimescale(sample.decodeTimestamp, track.timescale, false);
		let delta = Math.round(timescaleUnits - track.lastTimescaleUnits);
		track.lastTimescaleUnits += delta;
		track.lastSample.timescaleUnitsToNextSample = delta;
		if (__privateGet(this, _options).fastStart !== "fragmented") {
			let lastTableEntry = last(track.timeToSampleTable);
			if (lastTableEntry.sampleCount === 1) {
				lastTableEntry.sampleDelta = delta;
				lastTableEntry.sampleCount++;
			} else if (lastTableEntry.sampleDelta === delta) lastTableEntry.sampleCount++;
			else {
				lastTableEntry.sampleCount--;
				track.timeToSampleTable.push({
					sampleCount: 2,
					sampleDelta: delta
				});
			}
			const lastCompositionTimeOffsetTableEntry = last(track.compositionTimeOffsetTable);
			if (lastCompositionTimeOffsetTableEntry.sampleCompositionTimeOffset === sampleCompositionTimeOffset) lastCompositionTimeOffsetTableEntry.sampleCount++;
			else track.compositionTimeOffsetTable.push({
				sampleCount: 1,
				sampleCompositionTimeOffset
			});
		}
	} else {
		track.lastTimescaleUnits = 0;
		if (__privateGet(this, _options).fastStart !== "fragmented") {
			track.timeToSampleTable.push({
				sampleCount: 1,
				sampleDelta: intoTimescale(sample.duration, track.timescale)
			});
			track.compositionTimeOffsetTable.push({
				sampleCount: 1,
				sampleCompositionTimeOffset
			});
		}
	}
	track.lastSample = sample;
	let beginNewChunk = false;
	if (!track.currentChunk) beginNewChunk = true;
	else {
		let currentChunkDuration = sample.presentationTimestamp - track.currentChunk.startTimestamp;
		if (__privateGet(this, _options).fastStart === "fragmented") {
			let mostImportantTrack = __privateGet(this, _videoTrack) ?? __privateGet(this, _audioTrack);
			const chunkDuration = __privateGet(this, _options).minFragmentDuration ?? 1;
			if (track === mostImportantTrack && sample.type === "key" && currentChunkDuration >= chunkDuration) {
				beginNewChunk = true;
				__privateMethod(this, _finalizeFragment, finalizeFragment_fn).call(this);
			}
		} else beginNewChunk = currentChunkDuration >= .5;
	}
	if (beginNewChunk) {
		if (track.currentChunk) __privateMethod(this, _finalizeCurrentChunk, finalizeCurrentChunk_fn).call(this, track);
		track.currentChunk = {
			startTimestamp: sample.presentationTimestamp,
			samples: []
		};
	}
	track.currentChunk.samples.push(sample);
};
_validateTimestamp = /* @__PURE__ */ new WeakSet();
validateTimestamp_fn = function(presentationTimestamp, decodeTimestamp, track) {
	const strictTimestampBehavior = __privateGet(this, _options).firstTimestampBehavior === "strict";
	const noLastDecodeTimestamp = track.lastDecodeTimestamp === -1;
	if (strictTimestampBehavior && noLastDecodeTimestamp && decodeTimestamp !== 0) throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${decodeTimestamp}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);
	else if (__privateGet(this, _options).firstTimestampBehavior === "offset" || __privateGet(this, _options).firstTimestampBehavior === "cross-track-offset") {
		if (track.firstDecodeTimestamp === void 0) track.firstDecodeTimestamp = decodeTimestamp;
		let baseDecodeTimestamp;
		if (__privateGet(this, _options).firstTimestampBehavior === "offset") baseDecodeTimestamp = track.firstDecodeTimestamp;
		else baseDecodeTimestamp = Math.min(__privateGet(this, _videoTrack)?.firstDecodeTimestamp ?? Infinity, __privateGet(this, _audioTrack)?.firstDecodeTimestamp ?? Infinity);
		decodeTimestamp -= baseDecodeTimestamp;
		presentationTimestamp -= baseDecodeTimestamp;
	}
	if (decodeTimestamp < track.lastDecodeTimestamp) throw new Error(`Timestamps must be monotonically increasing (DTS went from ${track.lastDecodeTimestamp * 1e6} to ${decodeTimestamp * 1e6}).`);
	track.lastDecodeTimestamp = decodeTimestamp;
	return {
		presentationTimestamp,
		decodeTimestamp
	};
};
_finalizeCurrentChunk = /* @__PURE__ */ new WeakSet();
finalizeCurrentChunk_fn = function(track) {
	if (__privateGet(this, _options).fastStart === "fragmented") throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");
	if (!track.currentChunk) return;
	track.finalizedChunks.push(track.currentChunk);
	__privateGet(this, _finalizedChunks).push(track.currentChunk);
	if (track.compactlyCodedChunkTable.length === 0 || last(track.compactlyCodedChunkTable).samplesPerChunk !== track.currentChunk.samples.length) track.compactlyCodedChunkTable.push({
		firstChunk: track.finalizedChunks.length,
		samplesPerChunk: track.currentChunk.samples.length
	});
	if (__privateGet(this, _options).fastStart === "in-memory") {
		track.currentChunk.offset = 0;
		return;
	}
	track.currentChunk.offset = __privateGet(this, _writer).pos;
	for (let sample of track.currentChunk.samples) {
		__privateGet(this, _writer).write(sample.data);
		sample.data = null;
	}
	__privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
};
_finalizeFragment = /* @__PURE__ */ new WeakSet();
finalizeFragment_fn = function(flushStreamingWriter = true) {
	if (__privateGet(this, _options).fastStart !== "fragmented") throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");
	let tracks = [__privateGet(this, _videoTrack), __privateGet(this, _audioTrack)].filter((track) => track && track.currentChunk);
	if (tracks.length === 0) return;
	let fragmentNumber = __privateWrapper(this, _nextFragmentNumber)._++;
	if (fragmentNumber === 1) {
		let movieBox = moov(tracks, __privateGet(this, _creationTime), true);
		__privateGet(this, _writer).writeBox(movieBox);
	}
	let moofOffset = __privateGet(this, _writer).pos;
	let moofBox = moof(fragmentNumber, tracks);
	__privateGet(this, _writer).writeBox(moofBox);
	{
		let mdatBox = mdat(false);
		let totalTrackSampleSize = 0;
		for (let track of tracks) for (let sample of track.currentChunk.samples) totalTrackSampleSize += sample.size;
		let mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
		if (mdatSize >= 2 ** 32) {
			mdatBox.largeSize = true;
			mdatSize = __privateGet(this, _writer).measureBox(mdatBox) + totalTrackSampleSize;
		}
		mdatBox.size = mdatSize;
		__privateGet(this, _writer).writeBox(mdatBox);
	}
	for (let track of tracks) {
		track.currentChunk.offset = __privateGet(this, _writer).pos;
		track.currentChunk.moofOffset = moofOffset;
		for (let sample of track.currentChunk.samples) {
			__privateGet(this, _writer).write(sample.data);
			sample.data = null;
		}
	}
	let endPos = __privateGet(this, _writer).pos;
	__privateGet(this, _writer).seek(__privateGet(this, _writer).offsets.get(moofBox));
	let newMoofBox = moof(fragmentNumber, tracks);
	__privateGet(this, _writer).writeBox(newMoofBox);
	__privateGet(this, _writer).seek(endPos);
	for (let track of tracks) {
		track.finalizedChunks.push(track.currentChunk);
		__privateGet(this, _finalizedChunks).push(track.currentChunk);
		track.currentChunk = null;
	}
	if (flushStreamingWriter) __privateMethod(this, _maybeFlushStreamingTargetWriter, maybeFlushStreamingTargetWriter_fn).call(this);
};
_maybeFlushStreamingTargetWriter = /* @__PURE__ */ new WeakSet();
maybeFlushStreamingTargetWriter_fn = function() {
	if (__privateGet(this, _writer) instanceof StreamTargetWriter) __privateGet(this, _writer).flush();
};
_ensureNotFinalized = /* @__PURE__ */ new WeakSet();
ensureNotFinalized_fn = function() {
	if (__privateGet(this, _finalized)) throw new Error("Cannot add new video or audio chunks after the file has been finalized.");
};
// src/lib/apiBase.ts
var API_BASE_STORAGE_KEY = "callanalyzer.apiBaseUrl.v1";
/**
* Validates and normalizes a remote backend origin URL.
* Strictly permits HTTPS origins only (no javascript:, data:, or cleartext http:).
*/
function normalizeApiBaseUrl(raw) {
	const trimmed = (raw ?? "").trim();
	if (!trimmed) return "";
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "https:") return "";
		if (!parsed.hostname || parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") return "";
		return parsed.origin;
	} catch {
		return "";
	}
}
/**
* Returns true when running inside the Capacitor Android APK or a static-only
* hosting origin (e.g. Firebase Hosting) that does not run Express `/api/*` routes.
*/
function isStaticOnlyClient() {
	if (isNativeCapacitor()) return true;
	if (typeof window === "undefined") return false;
	const host = (window.location.hostname || "").toLowerCase();
	return host.endsWith(".web.app") || host.endsWith(".firebaseapp.com");
}
function getEnvApiBaseUrl() {
	try {
		return normalizeApiBaseUrl(void 0);
	} catch {
		return "";
	}
}
function getSavedApiBaseUrl() {
	if (typeof window === "undefined") return "";
	try {
		return normalizeApiBaseUrl(window.localStorage.getItem(API_BASE_STORAGE_KEY));
	} catch {
		return "";
	}
}
function getConfiguredApiBaseUrl() {
	return getSavedApiBaseUrl() || getEnvApiBaseUrl();
}
function setConfiguredApiBaseUrl(raw) {
	const normalized = normalizeApiBaseUrl(raw);
	if (!normalized) throw new Error("Enter a valid HTTPS server URL (for example: https://your-service.run.app).");
	if (typeof window !== "undefined") try {
		window.localStorage.setItem(API_BASE_STORAGE_KEY, normalized);
	} catch {}
	return normalized;
}
function clearConfiguredApiBaseUrl() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(API_BASE_STORAGE_KEY);
	} catch {}
}
/**
* Resolves a backend `/api/...` path against the configured HTTPS backend origin
* (when set, such as inside the Android APK or static hosting), or leaves it
* relative on full-stack web deployments.
*/
function resolveApiUrl(path) {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	const base = getConfiguredApiBaseUrl();
	if (!base) return cleanPath;
	return `${base}${cleanPath}`;
}
async function testApiServerHealth(rawUrl) {
	const origin = normalizeApiBaseUrl(rawUrl);
	if (!origin) return {
		ok: false,
		origin: "",
		error: "Enter a valid HTTPS server URL (for example: https://your-service.run.app)."
	};
	try {
		const res = await fetch(`${origin}/api/health`, {
			method: "GET",
			cache: "no-store"
		});
		if (!(res.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) return {
			ok: false,
			origin,
			error: `Server at ${origin} returned HTML/non-JSON (${res.status}). Make sure it runs the Node backend (server.ts), not static hosting.`
		};
		const data = await res.json();
		if (!res.ok || data.ok !== true) return {
			ok: false,
			origin,
			error: `Server health check failed (${res.status}).`
		};
		return {
			ok: true,
			origin,
			ttsConfigured: {
				gemini: Boolean(data.ttsConfigured?.gemini),
				elevenlabs: Boolean(data.ttsConfigured?.elevenlabs),
				easyvoice: Boolean(data.ttsConfigured?.easyvoice),
				addis: Boolean(data.ttsConfigured?.addis)
			}
		};
	} catch (err) {
		return {
			ok: false,
			origin,
			error: `Could not reach ${origin}/api/health (${err instanceof Error ? err.message : "Network error"}). Verify the URL is live and allows HTTPS requests.`
		};
	}
}
// src/lib/amharicTtsPolish.ts
var AMHARIC_DELIVERY_STYLES = [
	{
		id: "natural",
		label: "Natural Pacing",
		hint: "Pure Fidel, clean micro-breaths & pitch drops",
		recommendedStability: .44,
		ssmlRate: "0%",
		ssmlPitch: "0st",
		breakMs: 450
	},
	{
		id: "expressive",
		label: "Expressive Story",
		hint: "Warm breaths, vocal stress & rising intonation",
		recommendedStability: .36,
		ssmlRate: "-4%",
		ssmlPitch: "+1st",
		breakMs: 550
	},
	{
		id: "dramatic",
		label: "Dramatic Pause",
		hint: "Deliberate hesitations (...) & deeper pitch",
		recommendedStability: .32,
		ssmlRate: "-8%",
		ssmlPitch: "-2st",
		breakMs: 650
	},
	{
		id: "energetic",
		label: "Energetic Promo",
		hint: "Crisp punchy hooks with exclamation lifts",
		recommendedStability: .34,
		ssmlRate: "+6%",
		ssmlPitch: "+2st",
		breakMs: 400
	}
];
var AMHARIC_ONES = [
	"ዜሮ",
	"አንድ",
	"ሁለት",
	"ሦስት",
	"አራት",
	"አምስት",
	"ስድስት",
	"ሰባት",
	"ስምንት",
	"ዘጠኝ"
];
var AMHARIC_TENS = [
	"",
	"አሥር",
	"ሃያ",
	"ሰላሳ",
	"አርባ",
	"ሃምሳ",
	"ስድሳ",
	"ሰባ",
	"ሰማንያ",
	"ዘጠና"
];
var AMHARIC_TEENS = [
	"አሥር",
	"አሥራ አንድ",
	"አሥራ ሁለት",
	"አሥራ ሦስት",
	"አሥራ አራት",
	"አሥራ አምስት",
	"አሥራ ስድስት",
	"አሥራ ሰባት",
	"አሥራ ስምንት",
	"አሥራ ዘጠኝ"
];
/**
* Converts non-negative integers (0..9999) into natural spoken Amharic Fidel words
* so TTS engines apply genuine Ethiopian word stress instead of robotic digit reading.
*/
function numberToAmharicWords(value) {
	const n = Math.floor(Math.abs(value));
	if (!Number.isFinite(n) || n > 9999) return String(value).split("").map((ch) => {
		const d = Number(ch);
		return Number.isInteger(d) && d >= 0 && d <= 9 ? AMHARIC_ONES[d] : ch;
	}).join(" ");
	if (n < 10) return AMHARIC_ONES[n];
	if (n < 20) return AMHARIC_TEENS[n - 10];
	if (n < 100) {
		const t = Math.floor(n / 10);
		const o = n % 10;
		return o === 0 ? AMHARIC_TENS[t] : `${AMHARIC_TENS[t]} ${AMHARIC_ONES[o]}`;
	}
	if (n < 1e3) {
		const h = Math.floor(n / 100);
		const rem = n % 100;
		const hPart = h === 1 ? "መቶ" : `${AMHARIC_ONES[h]} መቶ`;
		return rem === 0 ? hPart : `${hPart} ${numberToAmharicWords(rem)}`;
	}
	const th = Math.floor(n / 1e3);
	const rem = n % 1e3;
	const thPart = th === 1 ? "አንድ ሺህ" : `${AMHARIC_ONES[th]} ሺህ`;
	return rem === 0 ? thPart : `${thPart} ${numberToAmharicWords(rem)}`;
}
var LATIN_TO_AMHARIC_PHONETIC = [
	[/\bDual[\s-]?SIM\b/gi, "ባለ ሁለት ሲም"],
	[/\bCall\s+Analyzer\s*[-–]?\s*ETH\b/gi, "ኮል አናላይዘር ኢትዮጵያ"],
	[/\bEthio\s+Telecom\b/gi, "ኢትዮ ቴሌኮም"],
	[/\bSafaricom\b/gi, "ሳፋሪኮም"],
	[/\bTelegram\b/gi, "ቴሌግራም"],
	[/\bWhatsApp\b/gi, "ዋትስአፕ"],
	[/\bAndroid\b/gi, "አንድሮይድ"],
	[/\bUSSD\b/gi, "ዩ ኤስ ኤስ ዲ"],
	[/\bPDF\b/gi, "ፒ ዲ ኤፍ"],
	[/\bCSV\b/gi, "ሲ ኤስ ቪ"],
	[/\bJSON\b/gi, "ጄሰን"],
	[/\bSMS\b/gi, "ኤስ ኤም ኤስ"],
	[/\bPIN\b/gi, "ፒን"],
	[/\bSIM\b/gi, "ሲም"],
	[/\bHR\b/gi, "ኤች አር"],
	[/\bETB\b/gi, "ብር"],
	[/\bVIP\b/gi, "ቪ አይ ፒ"],
	[/\b24\s*\/\s*7\b/g, "በቀን ሃያ አራት ሰዓት"]
];
/**
* Replaces digits, percentages, time expressions, and common Latin tech acronyms
* with pure Amharic Fidel phonetics so multilingual TTS models never break accent.
*/
function convertAmharicNumbersAndAcronymsToFidel(input) {
	let out = input;
	for (const [pattern, replacement] of LATIN_TO_AMHARIC_PHONETIC) out = out.replace(pattern, replacement);
	out = out.replace(/(\d{1,4})\s*%/g, (_m, digits) => `${numberToAmharicWords(Number(digits))} በመቶ`);
	out = out.replace(/\b(\d{1,2}):(\d{2})\b/g, (_m, hh, mm) => {
		const hNum = Number(hh);
		const mNum = Number(mm);
		if (mNum === 0) return `${numberToAmharicWords(hNum)} ሰዓት`;
		return `${numberToAmharicWords(hNum)} ሰዓት ከ${numberToAmharicWords(mNum)}`;
	});
	out = out.replace(/\b(\d{1,4})\b/g, (_m, digits) => numberToAmharicWords(Number(digits)));
	return out;
}
/**
* Applies Amharic TTS pacing, punctuation, breath marks, and optional expressive emphasis:
* - Pure Fidel numbers & acronyms (no flat robotic digits or accent switching)
* - Netela Serez (፣) micro-breaths before pivot conjunctions
* - Arat Neteb (።) pitch drops + Western ? / ! triggers for neural intonation
* - Optional dramatic ellipses (...) and tasteful vowel stretching for vocal emotion
*/
function polishAmharicForExpressiveTts(script, style = "expressive") {
	return script.split(/\r?\n/).map((rawLine) => {
		const trimmed = rawLine.trim();
		if (!trimmed) return "";
		let line = convertAmharicNumbersAndAcronymsToFidel(trimmed);
		line = line.replace(/፧/g, "?");
		line = line.replace(/፡/g, " ");
		line = line.replace(/,\s*/g, "፣ ");
		line = line.replace(/(?<!^)(?<![፣፤።!?…—])\s+(ነገር ግን|ግን|ስለዚህ|ወዲያውኑ|በተጨማሪም|ከዚያም)/g, "፣ $1");
		if (style === "dramatic" || style === "expressive") {
			line = line.replace(/(ነገር ግን|ግን)(?!\.\.\.)(?=\s)/g, "$1...");
			if (style === "dramatic") line = line.replace(/፤\s*/g, "... ");
		}
		if (style === "expressive" || style === "dramatic") {
			line = line.replace(/በጣም(?!ኣ)/g, "በጣኣም");
			line = line.replace(/አስገራሚ(?!ኣ)/g, "አስገራኣሚ");
		}
		const looksLikeQuestion = /(?:እንዴት|ለምን|መቼ|ማን|ምን|ይሆን|ነው ወይ|አለፈ|ያውቃሉ)/.test(line);
		if (!/[።!?]$/.test(line)) {
			if (looksLikeQuestion) line = `${line}?`;
			else if (style === "energetic") line = `${line}!`;
			else line = `${line}።`;
		} else if (style === "energetic" && line.endsWith("።") && !looksLikeQuestion) {
			if (/(?:ይጫኑ|ይጀምሩ|ይሞክሩ|ያግኙ|ይላኩ|አዳነ|ተደሰተ|አሁኑኑ|ዛሬውኑ)/.test(line)) line = `${line.slice(0, -1)}!`;
		}
		return line.replace(/\s{2,}/g, " ").trim();
	}).join("\n").trim();
}
function escapeXml(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/**
* Builds valid SSML markup (<speak>, <prosody>, <break/>) for platforms that support
* Amharic SSML (Azure Neural TTS, Google Cloud TTS, Amazon Polly).
*/
function buildAmharicSsml(script, style = "expressive") {
	const cfg = AMHARIC_DELIVERY_STYLES.find((s) => s.id === style) ?? AMHARIC_DELIVERY_STYLES[1];
	const lines = polishAmharicForExpressiveTts(script, style).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
	if (lines.length === 0) return "<speak></speak>";
	return `<speak>\n${lines.map((line) => {
		const escaped = escapeXml(line).replace(/\.\.\./g, "<break time=\"380ms\"/>");
		return `  <prosody rate="${cfg.ssmlRate}" pitch="${cfg.ssmlPitch}">${escaped}</prosody>`;
	}).join(`\n  <break time="${cfg.breakMs}ms"/>\n`)}\n</speak>`;
}
// node_modules/qrcode/lib/can-promise.js
var require_can_promise = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = function() {
		return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
	};
}));
// node_modules/qrcode/lib/core/utils.js
var require_utils$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var toSJISFunction;
	var CODEWORDS_COUNT = [
		0,
		26,
		44,
		70,
		100,
		134,
		172,
		196,
		242,
		292,
		346,
		404,
		466,
		532,
		581,
		655,
		733,
		815,
		901,
		991,
		1085,
		1156,
		1258,
		1364,
		1474,
		1588,
		1706,
		1828,
		1921,
		2051,
		2185,
		2323,
		2465,
		2611,
		2761,
		2876,
		3034,
		3196,
		3362,
		3532,
		3706
	];
	/**
	* Returns the QR Code size for the specified version
	*
	* @param  {Number} version QR Code version
	* @return {Number}         size of QR code
	*/
	exports.getSymbolSize = function getSymbolSize(version) {
		if (!version) throw new Error("\"version\" cannot be null or undefined");
		if (version < 1 || version > 40) throw new Error("\"version\" should be in range from 1 to 40");
		return version * 4 + 17;
	};
	/**
	* Returns the total number of codewords used to store data and EC information.
	*
	* @param  {Number} version QR Code version
	* @return {Number}         Data length in bits
	*/
	exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
		return CODEWORDS_COUNT[version];
	};
	/**
	* Encode data with Bose-Chaudhuri-Hocquenghem
	*
	* @param  {Number} data Value to encode
	* @return {Number}      Encoded value
	*/
	exports.getBCHDigit = function(data) {
		let digit = 0;
		while (data !== 0) {
			digit++;
			data >>>= 1;
		}
		return digit;
	};
	exports.setToSJISFunction = function setToSJISFunction(f) {
		if (typeof f !== "function") throw new Error("\"toSJISFunc\" is not a valid function.");
		toSJISFunction = f;
	};
	exports.isKanjiModeEnabled = function() {
		return typeof toSJISFunction !== "undefined";
	};
	exports.toSJIS = function toSJIS(kanji) {
		return toSJISFunction(kanji);
	};
}));
// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.L = { bit: 1 };
	exports.M = { bit: 0 };
	exports.Q = { bit: 3 };
	exports.H = { bit: 2 };
	function fromString(string) {
		if (typeof string !== "string") throw new Error("Param is not a string");
		switch (string.toLowerCase()) {
			case "l":
			case "low": return exports.L;
			case "m":
			case "medium": return exports.M;
			case "q":
			case "quartile": return exports.Q;
			case "h":
			case "high": return exports.H;
			default: throw new Error("Unknown EC Level: " + string);
		}
	}
	exports.isValid = function isValid(level) {
		return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
	};
	exports.from = function from(value, defaultValue) {
		if (exports.isValid(value)) return value;
		try {
			return fromString(value);
		} catch (e) {
			return defaultValue;
		}
	};
}));
// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function BitBuffer() {
		this.buffer = [];
		this.length = 0;
	}
	BitBuffer.prototype = {
		get: function(index) {
			const bufIndex = Math.floor(index / 8);
			return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
		},
		put: function(num, length) {
			for (let i = 0; i < length; i++) this.putBit((num >>> length - i - 1 & 1) === 1);
		},
		getLengthInBits: function() {
			return this.length;
		},
		putBit: function(bit) {
			const bufIndex = Math.floor(this.length / 8);
			if (this.buffer.length <= bufIndex) this.buffer.push(0);
			if (bit) this.buffer[bufIndex] |= 128 >>> this.length % 8;
			this.length++;
		}
	};
	module.exports = BitBuffer;
}));
// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Helper class to handle QR Code symbol modules
	*
	* @param {Number} size Symbol size
	*/
	function BitMatrix(size) {
		if (!size || size < 1) throw new Error("BitMatrix size must be defined and greater than 0");
		this.size = size;
		this.data = new Uint8Array(size * size);
		this.reservedBit = new Uint8Array(size * size);
	}
	/**
	* Set bit value at specified location
	* If reserved flag is set, this bit will be ignored during masking process
	*
	* @param {Number}  row
	* @param {Number}  col
	* @param {Boolean} value
	* @param {Boolean} reserved
	*/
	BitMatrix.prototype.set = function(row, col, value, reserved) {
		const index = row * this.size + col;
		this.data[index] = value;
		if (reserved) this.reservedBit[index] = true;
	};
	/**
	* Returns bit value at specified location
	*
	* @param  {Number}  row
	* @param  {Number}  col
	* @return {Boolean}
	*/
	BitMatrix.prototype.get = function(row, col) {
		return this.data[row * this.size + col];
	};
	/**
	* Applies xor operator at specified location
	* (used during masking process)
	*
	* @param {Number}  row
	* @param {Number}  col
	* @param {Boolean} value
	*/
	BitMatrix.prototype.xor = function(row, col, value) {
		this.data[row * this.size + col] ^= value;
	};
	/**
	* Check if bit at specified location is reserved
	*
	* @param {Number}   row
	* @param {Number}   col
	* @return {Boolean}
	*/
	BitMatrix.prototype.isReserved = function(row, col) {
		return this.reservedBit[row * this.size + col];
	};
	module.exports = BitMatrix;
}));
// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Alignment pattern are fixed reference pattern in defined positions
	* in a matrix symbology, which enables the decode software to re-synchronise
	* the coordinate mapping of the image modules in the event of moderate amounts
	* of distortion of the image.
	*
	* Alignment patterns are present only in QR Code symbols of version 2 or larger
	* and their number depends on the symbol version.
	*/
	var getSymbolSize = require_utils$1().getSymbolSize;
	/**
	* Calculate the row/column coordinates of the center module of each alignment pattern
	* for the specified QR Code version.
	*
	* The alignment patterns are positioned symmetrically on either side of the diagonal
	* running from the top left corner of the symbol to the bottom right corner.
	*
	* Since positions are simmetrical only half of the coordinates are returned.
	* Each item of the array will represent in turn the x and y coordinate.
	* @see {@link getPositions}
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinate
	*/
	exports.getRowColCoords = function getRowColCoords(version) {
		if (version === 1) return [];
		const posCount = Math.floor(version / 7) + 2;
		const size = getSymbolSize(version);
		const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
		const positions = [size - 7];
		for (let i = 1; i < posCount - 1; i++) positions[i] = positions[i - 1] - intervals;
		positions.push(6);
		return positions.reverse();
	};
	/**
	* Returns an array containing the positions of each alignment pattern.
	* Each array's element represent the center point of the pattern as (x, y) coordinates
	*
	* Coordinates are calculated expanding the row/column coordinates returned by {@link getRowColCoords}
	* and filtering out the items that overlaps with finder pattern
	*
	* @example
	* For a Version 7 symbol {@link getRowColCoords} returns values 6, 22 and 38.
	* The alignment patterns, therefore, are to be centered on (row, column)
	* positions (6,22), (22,6), (22,22), (22,38), (38,22), (38,38).
	* Note that the coordinates (6,6), (6,38), (38,6) are occupied by finder patterns
	* and are not therefore used for alignment patterns.
	*
	* let pos = getPositions(7)
	* // [[6,22], [22,6], [22,22], [22,38], [38,22], [38,38]]
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinates
	*/
	exports.getPositions = function getPositions(version) {
		const coords = [];
		const pos = exports.getRowColCoords(version);
		const posLength = pos.length;
		for (let i = 0; i < posLength; i++) for (let j = 0; j < posLength; j++) {
			if (i === 0 && j === 0 || i === 0 && j === posLength - 1 || i === posLength - 1 && j === 0) continue;
			coords.push([pos[i], pos[j]]);
		}
		return coords;
	};
}));
// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	var getSymbolSize = require_utils$1().getSymbolSize;
	var FINDER_PATTERN_SIZE = 7;
	/**
	* Returns an array containing the positions of each finder pattern.
	* Each array's element represent the top-left point of the pattern as (x, y) coordinates
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinates
	*/
	exports.getPositions = function getPositions(version) {
		const size = getSymbolSize(version);
		return [
			[0, 0],
			[size - FINDER_PATTERN_SIZE, 0],
			[0, size - FINDER_PATTERN_SIZE]
		];
	};
}));
// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Data mask pattern reference
	* @type {Object}
	*/
	exports.Patterns = {
		PATTERN000: 0,
		PATTERN001: 1,
		PATTERN010: 2,
		PATTERN011: 3,
		PATTERN100: 4,
		PATTERN101: 5,
		PATTERN110: 6,
		PATTERN111: 7
	};
	/**
	* Weighted penalty scores for the undesirable features
	* @type {Object}
	*/
	var PenaltyScores = {
		N1: 3,
		N2: 3,
		N3: 40,
		N4: 10
	};
	/**
	* Check if mask pattern value is valid
	*
	* @param  {Number}  mask    Mask pattern
	* @return {Boolean}         true if valid, false otherwise
	*/
	exports.isValid = function isValid(mask) {
		return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
	};
	/**
	* Returns mask pattern from a value.
	* If value is not valid, returns undefined
	*
	* @param  {Number|String} value        Mask pattern value
	* @return {Number}                     Valid mask pattern or undefined
	*/
	exports.from = function from(value) {
		return exports.isValid(value) ? parseInt(value, 10) : void 0;
	};
	/**
	* Find adjacent modules in row/column with the same color
	* and assign a penalty value.
	*
	* Points: N1 + i
	* i is the amount by which the number of adjacent modules of the same color exceeds 5
	*/
	exports.getPenaltyN1 = function getPenaltyN1(data) {
		const size = data.size;
		let points = 0;
		let sameCountCol = 0;
		let sameCountRow = 0;
		let lastCol = null;
		let lastRow = null;
		for (let row = 0; row < size; row++) {
			sameCountCol = sameCountRow = 0;
			lastCol = lastRow = null;
			for (let col = 0; col < size; col++) {
				let module = data.get(row, col);
				if (module === lastCol) sameCountCol++;
				else {
					if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
					lastCol = module;
					sameCountCol = 1;
				}
				module = data.get(col, row);
				if (module === lastRow) sameCountRow++;
				else {
					if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
					lastRow = module;
					sameCountRow = 1;
				}
			}
			if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
			if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
		}
		return points;
	};
	/**
	* Find 2x2 blocks with the same color and assign a penalty value
	*
	* Points: N2 * (m - 1) * (n - 1)
	*/
	exports.getPenaltyN2 = function getPenaltyN2(data) {
		const size = data.size;
		let points = 0;
		for (let row = 0; row < size - 1; row++) for (let col = 0; col < size - 1; col++) {
			const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
			if (last === 4 || last === 0) points++;
		}
		return points * PenaltyScores.N2;
	};
	/**
	* Find 1:1:3:1:1 ratio (dark:light:dark:light:dark) pattern in row/column,
	* preceded or followed by light area 4 modules wide
	*
	* Points: N3 * number of pattern found
	*/
	exports.getPenaltyN3 = function getPenaltyN3(data) {
		const size = data.size;
		let points = 0;
		let bitsCol = 0;
		let bitsRow = 0;
		for (let row = 0; row < size; row++) {
			bitsCol = bitsRow = 0;
			for (let col = 0; col < size; col++) {
				bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
				if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
				bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
				if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
			}
		}
		return points * PenaltyScores.N3;
	};
	/**
	* Calculate proportion of dark modules in entire symbol
	*
	* Points: N4 * k
	*
	* k is the rating of the deviation of the proportion of dark modules
	* in the symbol from 50% in steps of 5%
	*/
	exports.getPenaltyN4 = function getPenaltyN4(data) {
		let darkCount = 0;
		const modulesCount = data.data.length;
		for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
		return Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10) * PenaltyScores.N4;
	};
	/**
	* Return mask value at given position
	*
	* @param  {Number} maskPattern Pattern reference value
	* @param  {Number} i           Row
	* @param  {Number} j           Column
	* @return {Boolean}            Mask value
	*/
	function getMaskAt(maskPattern, i, j) {
		switch (maskPattern) {
			case exports.Patterns.PATTERN000: return (i + j) % 2 === 0;
			case exports.Patterns.PATTERN001: return i % 2 === 0;
			case exports.Patterns.PATTERN010: return j % 3 === 0;
			case exports.Patterns.PATTERN011: return (i + j) % 3 === 0;
			case exports.Patterns.PATTERN100: return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
			case exports.Patterns.PATTERN101: return i * j % 2 + i * j % 3 === 0;
			case exports.Patterns.PATTERN110: return (i * j % 2 + i * j % 3) % 2 === 0;
			case exports.Patterns.PATTERN111: return (i * j % 3 + (i + j) % 2) % 2 === 0;
			default: throw new Error("bad maskPattern:" + maskPattern);
		}
	}
	/**
	* Apply a mask pattern to a BitMatrix
	*
	* @param  {Number}    pattern Pattern reference number
	* @param  {BitMatrix} data    BitMatrix data
	*/
	exports.applyMask = function applyMask(pattern, data) {
		const size = data.size;
		for (let col = 0; col < size; col++) for (let row = 0; row < size; row++) {
			if (data.isReserved(row, col)) continue;
			data.xor(row, col, getMaskAt(pattern, row, col));
		}
	};
	/**
	* Returns the best mask pattern for data
	*
	* @param  {BitMatrix} data
	* @return {Number} Mask pattern reference number
	*/
	exports.getBestMask = function getBestMask(data, setupFormatFunc) {
		const numPatterns = Object.keys(exports.Patterns).length;
		let bestPattern = 0;
		let lowerPenalty = Infinity;
		for (let p = 0; p < numPatterns; p++) {
			setupFormatFunc(p);
			exports.applyMask(p, data);
			const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
			exports.applyMask(p, data);
			if (penalty < lowerPenalty) {
				lowerPenalty = penalty;
				bestPattern = p;
			}
		}
		return bestPattern;
	};
}));
// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = /* @__PURE__ */ __commonJSMin(((exports) => {
	var ECLevel = require_error_correction_level();
	var EC_BLOCKS_TABLE = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		1,
		2,
		2,
		4,
		1,
		2,
		4,
		4,
		2,
		4,
		4,
		4,
		2,
		4,
		6,
		5,
		2,
		4,
		6,
		6,
		2,
		5,
		8,
		8,
		4,
		5,
		8,
		8,
		4,
		5,
		8,
		11,
		4,
		8,
		10,
		11,
		4,
		9,
		12,
		16,
		4,
		9,
		16,
		16,
		6,
		10,
		12,
		18,
		6,
		10,
		17,
		16,
		6,
		11,
		16,
		19,
		6,
		13,
		18,
		21,
		7,
		14,
		21,
		25,
		8,
		16,
		20,
		25,
		8,
		17,
		23,
		25,
		9,
		17,
		23,
		34,
		9,
		18,
		25,
		30,
		10,
		20,
		27,
		32,
		12,
		21,
		29,
		35,
		12,
		23,
		34,
		37,
		12,
		25,
		34,
		40,
		13,
		26,
		35,
		42,
		14,
		28,
		38,
		45,
		15,
		29,
		40,
		48,
		16,
		31,
		43,
		51,
		17,
		33,
		45,
		54,
		18,
		35,
		48,
		57,
		19,
		37,
		51,
		60,
		19,
		38,
		53,
		63,
		20,
		40,
		56,
		66,
		21,
		43,
		59,
		70,
		22,
		45,
		62,
		74,
		24,
		47,
		65,
		77,
		25,
		49,
		68,
		81
	];
	var EC_CODEWORDS_TABLE = [
		7,
		10,
		13,
		17,
		10,
		16,
		22,
		28,
		15,
		26,
		36,
		44,
		20,
		36,
		52,
		64,
		26,
		48,
		72,
		88,
		36,
		64,
		96,
		112,
		40,
		72,
		108,
		130,
		48,
		88,
		132,
		156,
		60,
		110,
		160,
		192,
		72,
		130,
		192,
		224,
		80,
		150,
		224,
		264,
		96,
		176,
		260,
		308,
		104,
		198,
		288,
		352,
		120,
		216,
		320,
		384,
		132,
		240,
		360,
		432,
		144,
		280,
		408,
		480,
		168,
		308,
		448,
		532,
		180,
		338,
		504,
		588,
		196,
		364,
		546,
		650,
		224,
		416,
		600,
		700,
		224,
		442,
		644,
		750,
		252,
		476,
		690,
		816,
		270,
		504,
		750,
		900,
		300,
		560,
		810,
		960,
		312,
		588,
		870,
		1050,
		336,
		644,
		952,
		1110,
		360,
		700,
		1020,
		1200,
		390,
		728,
		1050,
		1260,
		420,
		784,
		1140,
		1350,
		450,
		812,
		1200,
		1440,
		480,
		868,
		1290,
		1530,
		510,
		924,
		1350,
		1620,
		540,
		980,
		1440,
		1710,
		570,
		1036,
		1530,
		1800,
		570,
		1064,
		1590,
		1890,
		600,
		1120,
		1680,
		1980,
		630,
		1204,
		1770,
		2100,
		660,
		1260,
		1860,
		2220,
		720,
		1316,
		1950,
		2310,
		750,
		1372,
		2040,
		2430
	];
	/**
	* Returns the number of error correction block that the QR Code should contain
	* for the specified version and error correction level.
	*
	* @param  {Number} version              QR Code version
	* @param  {Number} errorCorrectionLevel Error correction level
	* @return {Number}                      Number of error correction blocks
	*/
	exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
		switch (errorCorrectionLevel) {
			case ECLevel.L: return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
			case ECLevel.M: return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
			case ECLevel.Q: return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
			case ECLevel.H: return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
			default: return;
		}
	};
	/**
	* Returns the number of error correction codewords to use for the specified
	* version and error correction level.
	*
	* @param  {Number} version              QR Code version
	* @param  {Number} errorCorrectionLevel Error correction level
	* @return {Number}                      Number of error correction codewords
	*/
	exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
		switch (errorCorrectionLevel) {
			case ECLevel.L: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
			case ECLevel.M: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
			case ECLevel.Q: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
			case ECLevel.H: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
			default: return;
		}
	};
}));
// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = /* @__PURE__ */ __commonJSMin(((exports) => {
	var EXP_TABLE = /* @__PURE__ */ new Uint8Array(512);
	var LOG_TABLE = /* @__PURE__ */ new Uint8Array(256);
	(function initTables() {
		let x = 1;
		for (let i = 0; i < 255; i++) {
			EXP_TABLE[i] = x;
			LOG_TABLE[x] = i;
			x <<= 1;
			if (x & 256) x ^= 285;
		}
		for (let i = 255; i < 512; i++) EXP_TABLE[i] = EXP_TABLE[i - 255];
	})();
	/**
	* Returns log value of n inside Galois Field
	*
	* @param  {Number} n
	* @return {Number}
	*/
	exports.log = function log(n) {
		if (n < 1) throw new Error("log(" + n + ")");
		return LOG_TABLE[n];
	};
	/**
	* Returns anti-log value of n inside Galois Field
	*
	* @param  {Number} n
	* @return {Number}
	*/
	exports.exp = function exp(n) {
		return EXP_TABLE[n];
	};
	/**
	* Multiplies two number inside Galois Field
	*
	* @param  {Number} x
	* @param  {Number} y
	* @return {Number}
	*/
	exports.mul = function mul(x, y) {
		if (x === 0 || y === 0) return 0;
		return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
	};
}));
// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = /* @__PURE__ */ __commonJSMin(((exports) => {
	var GF = require_galois_field();
	/**
	* Multiplies two polynomials inside Galois Field
	*
	* @param  {Uint8Array} p1 Polynomial
	* @param  {Uint8Array} p2 Polynomial
	* @return {Uint8Array}    Product of p1 and p2
	*/
	exports.mul = function mul(p1, p2) {
		const coeff = new Uint8Array(p1.length + p2.length - 1);
		for (let i = 0; i < p1.length; i++) for (let j = 0; j < p2.length; j++) coeff[i + j] ^= GF.mul(p1[i], p2[j]);
		return coeff;
	};
	/**
	* Calculate the remainder of polynomials division
	*
	* @param  {Uint8Array} divident Polynomial
	* @param  {Uint8Array} divisor  Polynomial
	* @return {Uint8Array}          Remainder
	*/
	exports.mod = function mod(divident, divisor) {
		let result = new Uint8Array(divident);
		while (result.length - divisor.length >= 0) {
			const coeff = result[0];
			for (let i = 0; i < divisor.length; i++) result[i] ^= GF.mul(divisor[i], coeff);
			let offset = 0;
			while (offset < result.length && result[offset] === 0) offset++;
			result = result.slice(offset);
		}
		return result;
	};
	/**
	* Generate an irreducible generator polynomial of specified degree
	* (used by Reed-Solomon encoder)
	*
	* @param  {Number} degree Degree of the generator polynomial
	* @return {Uint8Array}    Buffer containing polynomial coefficients
	*/
	exports.generateECPolynomial = function generateECPolynomial(degree) {
		let poly = new Uint8Array([1]);
		for (let i = 0; i < degree; i++) poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
		return poly;
	};
}));
// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Polynomial = require_polynomial();
	function ReedSolomonEncoder(degree) {
		this.genPoly = void 0;
		this.degree = degree;
		if (this.degree) this.initialize(this.degree);
	}
	/**
	* Initialize the encoder.
	* The input param should correspond to the number of error correction codewords.
	*
	* @param  {Number} degree
	*/
	ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
		this.degree = degree;
		this.genPoly = Polynomial.generateECPolynomial(this.degree);
	};
	/**
	* Encodes a chunk of data
	*
	* @param  {Uint8Array} data Buffer containing input data
	* @return {Uint8Array}      Buffer containing encoded data
	*/
	ReedSolomonEncoder.prototype.encode = function encode(data) {
		if (!this.genPoly) throw new Error("Encoder not initialized");
		const paddedData = new Uint8Array(data.length + this.degree);
		paddedData.set(data);
		const remainder = Polynomial.mod(paddedData, this.genPoly);
		const start = this.degree - remainder.length;
		if (start > 0) {
			const buff = new Uint8Array(this.degree);
			buff.set(remainder, start);
			return buff;
		}
		return remainder;
	};
	module.exports = ReedSolomonEncoder;
}));
// node_modules/qrcode/lib/core/version-check.js
var require_version_check = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Check if QR Code version is valid
	*
	* @param  {Number}  version QR Code version
	* @return {Boolean}         true if valid version, false otherwise
	*/
	exports.isValid = function isValid(version) {
		return !isNaN(version) && version >= 1 && version <= 40;
	};
}));
// node_modules/qrcode/lib/core/regex.js
var require_regex = /* @__PURE__ */ __commonJSMin(((exports) => {
	var numeric = "[0-9]+";
	var alphanumeric = "[A-Z $%*+\\-./:]+";
	var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
	kanji = kanji.replace(/u/g, "\\u");
	var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
	exports.KANJI = new RegExp(kanji, "g");
	exports.BYTE_KANJI = /* @__PURE__ */ new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
	exports.BYTE = new RegExp(byte, "g");
	exports.NUMERIC = new RegExp(numeric, "g");
	exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
	var TEST_KANJI = new RegExp("^" + kanji + "$");
	var TEST_NUMERIC = /* @__PURE__ */ new RegExp("^[0-9]+$");
	var TEST_ALPHANUMERIC = /* @__PURE__ */ new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
	exports.testKanji = function testKanji(str) {
		return TEST_KANJI.test(str);
	};
	exports.testNumeric = function testNumeric(str) {
		return TEST_NUMERIC.test(str);
	};
	exports.testAlphanumeric = function testAlphanumeric(str) {
		return TEST_ALPHANUMERIC.test(str);
	};
}));
// node_modules/qrcode/lib/core/mode.js
var require_mode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var VersionCheck = require_version_check();
	var Regex = require_regex();
	/**
	* Numeric mode encodes data from the decimal digit set (0 - 9)
	* (byte values 30HEX to 39HEX).
	* Normally, 3 data characters are represented by 10 bits.
	*
	* @type {Object}
	*/
	exports.NUMERIC = {
		id: "Numeric",
		bit: 1,
		ccBits: [
			10,
			12,
			14
		]
	};
	/**
	* Alphanumeric mode encodes data from a set of 45 characters,
	* i.e. 10 numeric digits (0 - 9),
	*      26 alphabetic characters (A - Z),
	*   and 9 symbols (SP, $, %, *, +, -, ., /, :).
	* Normally, two input characters are represented by 11 bits.
	*
	* @type {Object}
	*/
	exports.ALPHANUMERIC = {
		id: "Alphanumeric",
		bit: 2,
		ccBits: [
			9,
			11,
			13
		]
	};
	/**
	* In byte mode, data is encoded at 8 bits per character.
	*
	* @type {Object}
	*/
	exports.BYTE = {
		id: "Byte",
		bit: 4,
		ccBits: [
			8,
			16,
			16
		]
	};
	/**
	* The Kanji mode efficiently encodes Kanji characters in accordance with
	* the Shift JIS system based on JIS X 0208.
	* The Shift JIS values are shifted from the JIS X 0208 values.
	* JIS X 0208 gives details of the shift coded representation.
	* Each two-byte character value is compacted to a 13-bit binary codeword.
	*
	* @type {Object}
	*/
	exports.KANJI = {
		id: "Kanji",
		bit: 8,
		ccBits: [
			8,
			10,
			12
		]
	};
	/**
	* Mixed mode will contain a sequences of data in a combination of any of
	* the modes described above
	*
	* @type {Object}
	*/
	exports.MIXED = { bit: -1 };
	/**
	* Returns the number of bits needed to store the data length
	* according to QR Code specifications.
	*
	* @param  {Mode}   mode    Data mode
	* @param  {Number} version QR Code version
	* @return {Number}         Number of bits
	*/
	exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
		if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
		if (!VersionCheck.isValid(version)) throw new Error("Invalid version: " + version);
		if (version >= 1 && version < 10) return mode.ccBits[0];
		else if (version < 27) return mode.ccBits[1];
		return mode.ccBits[2];
	};
	/**
	* Returns the most efficient mode to store the specified data
	*
	* @param  {String} dataStr Input data string
	* @return {Mode}           Best mode
	*/
	exports.getBestModeForData = function getBestModeForData(dataStr) {
		if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
		else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
		else if (Regex.testKanji(dataStr)) return exports.KANJI;
		else return exports.BYTE;
	};
	/**
	* Return mode name as string
	*
	* @param {Mode} mode Mode object
	* @returns {String}  Mode name
	*/
	exports.toString = function toString(mode) {
		if (mode && mode.id) return mode.id;
		throw new Error("Invalid mode");
	};
	/**
	* Check if input param is a valid mode object
	*
	* @param   {Mode}    mode Mode object
	* @returns {Boolean} True if valid mode, false otherwise
	*/
	exports.isValid = function isValid(mode) {
		return mode && mode.bit && mode.ccBits;
	};
	/**
	* Get mode object from its name
	*
	* @param   {String} string Mode name
	* @returns {Mode}          Mode object
	*/
	function fromString(string) {
		if (typeof string !== "string") throw new Error("Param is not a string");
		switch (string.toLowerCase()) {
			case "numeric": return exports.NUMERIC;
			case "alphanumeric": return exports.ALPHANUMERIC;
			case "kanji": return exports.KANJI;
			case "byte": return exports.BYTE;
			default: throw new Error("Unknown mode: " + string);
		}
	}
	/**
	* Returns mode from a value.
	* If value is not a valid mode, returns defaultValue
	*
	* @param  {Mode|String} value        Encoding mode
	* @param  {Mode}        defaultValue Fallback value
	* @return {Mode}                     Encoding mode
	*/
	exports.from = function from(value, defaultValue) {
		if (exports.isValid(value)) return value;
		try {
			return fromString(value);
		} catch (e) {
			return defaultValue;
		}
	};
}));
// node_modules/qrcode/lib/core/version.js
var require_version = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var ECCode = require_error_correction_code();
	var ECLevel = require_error_correction_level();
	var Mode = require_mode();
	var VersionCheck = require_version_check();
	var G18 = 7973;
	var G18_BCH = Utils.getBCHDigit(G18);
	function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
		for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) return currentVersion;
	}
	function getReservedBitsCount(mode, version) {
		return Mode.getCharCountIndicator(mode, version) + 4;
	}
	function getTotalBitsFromDataArray(segments, version) {
		let totalBits = 0;
		segments.forEach(function(data) {
			const reservedBits = getReservedBitsCount(data.mode, version);
			totalBits += reservedBits + data.getBitsLength();
		});
		return totalBits;
	}
	function getBestVersionForMixedData(segments, errorCorrectionLevel) {
		for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (getTotalBitsFromDataArray(segments, currentVersion) <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) return currentVersion;
	}
	/**
	* Returns version number from a value.
	* If value is not a valid version, returns defaultValue
	*
	* @param  {Number|String} value        QR Code version
	* @param  {Number}        defaultValue Fallback value
	* @return {Number}                     QR Code version number
	*/
	exports.from = function from(value, defaultValue) {
		if (VersionCheck.isValid(value)) return parseInt(value, 10);
		return defaultValue;
	};
	/**
	* Returns how much data can be stored with the specified QR code version
	* and error correction level
	*
	* @param  {Number} version              QR Code version (1-40)
	* @param  {Number} errorCorrectionLevel Error correction level
	* @param  {Mode}   mode                 Data mode
	* @return {Number}                      Quantity of storable data
	*/
	exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
		if (!VersionCheck.isValid(version)) throw new Error("Invalid QR Code version");
		if (typeof mode === "undefined") mode = Mode.BYTE;
		const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
		if (mode === Mode.MIXED) return dataTotalCodewordsBits;
		const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
		switch (mode) {
			case Mode.NUMERIC: return Math.floor(usableBits / 10 * 3);
			case Mode.ALPHANUMERIC: return Math.floor(usableBits / 11 * 2);
			case Mode.KANJI: return Math.floor(usableBits / 13);
			case Mode.BYTE:
			default: return Math.floor(usableBits / 8);
		}
	};
	/**
	* Returns the minimum version needed to contain the amount of data
	*
	* @param  {Segment} data                    Segment of data
	* @param  {Number} [errorCorrectionLevel=H] Error correction level
	* @param  {Mode} mode                       Data mode
	* @return {Number}                          QR Code version
	*/
	exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
		let seg;
		const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
		if (Array.isArray(data)) {
			if (data.length > 1) return getBestVersionForMixedData(data, ecl);
			if (data.length === 0) return 1;
			seg = data[0];
		} else seg = data;
		return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
	};
	/**
	* Returns version information with relative error correction bits
	*
	* The version information is included in QR Code symbols of version 7 or larger.
	* It consists of an 18-bit sequence containing 6 data bits,
	* with 12 error correction bits calculated using the (18, 6) Golay code.
	*
	* @param  {Number} version QR Code version
	* @return {Number}         Encoded version info bits
	*/
	exports.getEncodedBits = function getEncodedBits(version) {
		if (!VersionCheck.isValid(version) || version < 7) throw new Error("Invalid QR Code version");
		let d = version << 12;
		while (Utils.getBCHDigit(d) - G18_BCH >= 0) d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
		return version << 12 | d;
	};
}));
// node_modules/qrcode/lib/core/format-info.js
var require_format_info = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var G15 = 1335;
	var G15_MASK = 21522;
	var G15_BCH = Utils.getBCHDigit(G15);
	/**
	* Returns format information with relative error correction bits
	*
	* The format information is a 15-bit sequence containing 5 data bits,
	* with 10 error correction bits calculated using the (15, 5) BCH code.
	*
	* @param  {Number} errorCorrectionLevel Error correction level
	* @param  {Number} mask                 Mask pattern
	* @return {Number}                      Encoded format information bits
	*/
	exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
		const data = errorCorrectionLevel.bit << 3 | mask;
		let d = data << 10;
		while (Utils.getBCHDigit(d) - G15_BCH >= 0) d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
		return (data << 10 | d) ^ G15_MASK;
	};
}));
// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	function NumericData(data) {
		this.mode = Mode.NUMERIC;
		this.data = data.toString();
	}
	NumericData.getBitsLength = function getBitsLength(length) {
		return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
	};
	NumericData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	NumericData.prototype.getBitsLength = function getBitsLength() {
		return NumericData.getBitsLength(this.data.length);
	};
	NumericData.prototype.write = function write(bitBuffer) {
		let i, group, value;
		for (i = 0; i + 3 <= this.data.length; i += 3) {
			group = this.data.substr(i, 3);
			value = parseInt(group, 10);
			bitBuffer.put(value, 10);
		}
		const remainingNum = this.data.length - i;
		if (remainingNum > 0) {
			group = this.data.substr(i);
			value = parseInt(group, 10);
			bitBuffer.put(value, remainingNum * 3 + 1);
		}
	};
	module.exports = NumericData;
}));
// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	/**
	* Array of characters available in alphanumeric mode
	*
	* As per QR Code specification, to each character
	* is assigned a value from 0 to 44 which in this case coincides
	* with the array index
	*
	* @type {Array}
	*/
	var ALPHA_NUM_CHARS = [
		"0",
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"I",
		"J",
		"K",
		"L",
		"M",
		"N",
		"O",
		"P",
		"Q",
		"R",
		"S",
		"T",
		"U",
		"V",
		"W",
		"X",
		"Y",
		"Z",
		" ",
		"$",
		"%",
		"*",
		"+",
		"-",
		".",
		"/",
		":"
	];
	function AlphanumericData(data) {
		this.mode = Mode.ALPHANUMERIC;
		this.data = data;
	}
	AlphanumericData.getBitsLength = function getBitsLength(length) {
		return 11 * Math.floor(length / 2) + 6 * (length % 2);
	};
	AlphanumericData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	AlphanumericData.prototype.getBitsLength = function getBitsLength() {
		return AlphanumericData.getBitsLength(this.data.length);
	};
	AlphanumericData.prototype.write = function write(bitBuffer) {
		let i = 0;
		for (; i + 2 <= this.data.length; i += 2) {
			let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
			value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
			bitBuffer.put(value, 11);
		}
		if (this.data.length % 2) bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
	};
	module.exports = AlphanumericData;
}));
// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	function ByteData(data) {
		this.mode = Mode.BYTE;
		if (typeof data === "string") this.data = new TextEncoder().encode(data);
		else this.data = new Uint8Array(data);
	}
	ByteData.getBitsLength = function getBitsLength(length) {
		return length * 8;
	};
	ByteData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	ByteData.prototype.getBitsLength = function getBitsLength() {
		return ByteData.getBitsLength(this.data.length);
	};
	ByteData.prototype.write = function(bitBuffer) {
		for (let i = 0, l = this.data.length; i < l; i++) bitBuffer.put(this.data[i], 8);
	};
	module.exports = ByteData;
}));
// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	var Utils = require_utils$1();
	function KanjiData(data) {
		this.mode = Mode.KANJI;
		this.data = data;
	}
	KanjiData.getBitsLength = function getBitsLength(length) {
		return length * 13;
	};
	KanjiData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	KanjiData.prototype.getBitsLength = function getBitsLength() {
		return KanjiData.getBitsLength(this.data.length);
	};
	KanjiData.prototype.write = function(bitBuffer) {
		let i = 0;
		for (; i < this.data.length; i++) {
			let value = Utils.toSJIS(this.data[i]);
			if (value >= 33088 && value <= 40956) value -= 33088;
			else if (value >= 57408 && value <= 60351) value -= 49472;
			else throw new Error("Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8");
			value = (value >>> 8 & 255) * 192 + (value & 255);
			bitBuffer.put(value, 13);
		}
	};
	module.exports = KanjiData;
}));
// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/******************************************************************************
	* Created 2008-08-19.
	*
	* Dijkstra path-finding functions. Adapted from the Dijkstar Python project.
	*
	* Copyright (C) 2008
	*   Wyatt Baldwin <self@wyattbaldwin.com>
	*   All rights reserved
	*
	* Licensed under the MIT license.
	*
	*   http://www.opensource.org/licenses/mit-license.php
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
	* THE SOFTWARE.
	*****************************************************************************/
	var dijkstra = {
		single_source_shortest_paths: function(graph, s, d) {
			var predecessors = {};
			var costs = {};
			costs[s] = 0;
			var open = dijkstra.PriorityQueue.make();
			open.push(s, 0);
			var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
			while (!open.empty()) {
				closest = open.pop();
				u = closest.value;
				cost_of_s_to_u = closest.cost;
				adjacent_nodes = graph[u] || {};
				for (v in adjacent_nodes) if (adjacent_nodes.hasOwnProperty(v)) {
					cost_of_e = adjacent_nodes[v];
					cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
					cost_of_s_to_v = costs[v];
					first_visit = typeof costs[v] === "undefined";
					if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
						costs[v] = cost_of_s_to_u_plus_cost_of_e;
						open.push(v, cost_of_s_to_u_plus_cost_of_e);
						predecessors[v] = u;
					}
				}
			}
			if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
				var msg = [
					"Could not find a path from ",
					s,
					" to ",
					d,
					"."
				].join("");
				throw new Error(msg);
			}
			return predecessors;
		},
		extract_shortest_path_from_predecessor_list: function(predecessors, d) {
			var nodes = [];
			var u = d;
			while (u) {
				nodes.push(u);
				predecessors[u];
				u = predecessors[u];
			}
			nodes.reverse();
			return nodes;
		},
		find_path: function(graph, s, d) {
			var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
			return dijkstra.extract_shortest_path_from_predecessor_list(predecessors, d);
		},
		/**
		* A very naive priority queue implementation.
		*/
		PriorityQueue: {
			make: function(opts) {
				var T = dijkstra.PriorityQueue, t = {}, key;
				opts = opts || {};
				for (key in T) if (T.hasOwnProperty(key)) t[key] = T[key];
				t.queue = [];
				t.sorter = opts.sorter || T.default_sorter;
				return t;
			},
			default_sorter: function(a, b) {
				return a.cost - b.cost;
			},
			/**
			* Add a new item to the queue and ensure the highest priority element
			* is at the front of the queue.
			*/
			push: function(value, cost) {
				var item = {
					value,
					cost
				};
				this.queue.push(item);
				this.queue.sort(this.sorter);
			},
			/**
			* Return the highest priority element in the queue.
			*/
			pop: function() {
				return this.queue.shift();
			},
			empty: function() {
				return this.queue.length === 0;
			}
		}
	};
	if (typeof module !== "undefined") module.exports = dijkstra;
}));
// node_modules/qrcode/lib/core/segments.js
var require_segments = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Mode = require_mode();
	var NumericData = require_numeric_data();
	var AlphanumericData = require_alphanumeric_data();
	var ByteData = require_byte_data();
	var KanjiData = require_kanji_data();
	var Regex = require_regex();
	var Utils = require_utils$1();
	var dijkstra = require_dijkstra();
	/**
	* Returns UTF8 byte length
	*
	* @param  {String} str Input string
	* @return {Number}     Number of byte
	*/
	function getStringByteLength(str) {
		return unescape(encodeURIComponent(str)).length;
	}
	/**
	* Get a list of segments of the specified mode
	* from a string
	*
	* @param  {Mode}   mode Segment mode
	* @param  {String} str  String to process
	* @return {Array}       Array of object with segments data
	*/
	function getSegments(regex, mode, str) {
		const segments = [];
		let result;
		while ((result = regex.exec(str)) !== null) segments.push({
			data: result[0],
			index: result.index,
			mode,
			length: result[0].length
		});
		return segments;
	}
	/**
	* Extracts a series of segments with the appropriate
	* modes from a string
	*
	* @param  {String} dataStr Input string
	* @return {Array}          Array of object with segments data
	*/
	function getSegmentsFromString(dataStr) {
		const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
		const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
		let byteSegs;
		let kanjiSegs;
		if (Utils.isKanjiModeEnabled()) {
			byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
			kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
		} else {
			byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
			kanjiSegs = [];
		}
		return numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs).sort(function(s1, s2) {
			return s1.index - s2.index;
		}).map(function(obj) {
			return {
				data: obj.data,
				mode: obj.mode,
				length: obj.length
			};
		});
	}
	/**
	* Returns how many bits are needed to encode a string of
	* specified length with the specified mode
	*
	* @param  {Number} length String length
	* @param  {Mode} mode     Segment mode
	* @return {Number}        Bit length
	*/
	function getSegmentBitsLength(length, mode) {
		switch (mode) {
			case Mode.NUMERIC: return NumericData.getBitsLength(length);
			case Mode.ALPHANUMERIC: return AlphanumericData.getBitsLength(length);
			case Mode.KANJI: return KanjiData.getBitsLength(length);
			case Mode.BYTE: return ByteData.getBitsLength(length);
		}
	}
	/**
	* Merges adjacent segments which have the same mode
	*
	* @param  {Array} segs Array of object with segments data
	* @return {Array}      Array of object with segments data
	*/
	function mergeSegments(segs) {
		return segs.reduce(function(acc, curr) {
			const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
			if (prevSeg && prevSeg.mode === curr.mode) {
				acc[acc.length - 1].data += curr.data;
				return acc;
			}
			acc.push(curr);
			return acc;
		}, []);
	}
	/**
	* Generates a list of all possible nodes combination which
	* will be used to build a segments graph.
	*
	* Nodes are divided by groups. Each group will contain a list of all the modes
	* in which is possible to encode the given text.
	*
	* For example the text '12345' can be encoded as Numeric, Alphanumeric or Byte.
	* The group for '12345' will contain then 3 objects, one for each
	* possible encoding mode.
	*
	* Each node represents a possible segment.
	*
	* @param  {Array} segs Array of object with segments data
	* @return {Array}      Array of object with segments data
	*/
	function buildNodes(segs) {
		const nodes = [];
		for (let i = 0; i < segs.length; i++) {
			const seg = segs[i];
			switch (seg.mode) {
				case Mode.NUMERIC:
					nodes.push([
						seg,
						{
							data: seg.data,
							mode: Mode.ALPHANUMERIC,
							length: seg.length
						},
						{
							data: seg.data,
							mode: Mode.BYTE,
							length: seg.length
						}
					]);
					break;
				case Mode.ALPHANUMERIC:
					nodes.push([seg, {
						data: seg.data,
						mode: Mode.BYTE,
						length: seg.length
					}]);
					break;
				case Mode.KANJI:
					nodes.push([seg, {
						data: seg.data,
						mode: Mode.BYTE,
						length: getStringByteLength(seg.data)
					}]);
					break;
				case Mode.BYTE: nodes.push([{
					data: seg.data,
					mode: Mode.BYTE,
					length: getStringByteLength(seg.data)
				}]);
			}
		}
		return nodes;
	}
	/**
	* Builds a graph from a list of nodes.
	* All segments in each node group will be connected with all the segments of
	* the next group and so on.
	*
	* At each connection will be assigned a weight depending on the
	* segment's byte length.
	*
	* @param  {Array} nodes    Array of object with segments data
	* @param  {Number} version QR Code version
	* @return {Object}         Graph of all possible segments
	*/
	function buildGraph(nodes, version) {
		const table = {};
		const graph = { start: {} };
		let prevNodeIds = ["start"];
		for (let i = 0; i < nodes.length; i++) {
			const nodeGroup = nodes[i];
			const currentNodeIds = [];
			for (let j = 0; j < nodeGroup.length; j++) {
				const node = nodeGroup[j];
				const key = "" + i + j;
				currentNodeIds.push(key);
				table[key] = {
					node,
					lastCount: 0
				};
				graph[key] = {};
				for (let n = 0; n < prevNodeIds.length; n++) {
					const prevNodeId = prevNodeIds[n];
					if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
						graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
						table[prevNodeId].lastCount += node.length;
					} else {
						if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
						graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
					}
				}
			}
			prevNodeIds = currentNodeIds;
		}
		for (let n = 0; n < prevNodeIds.length; n++) graph[prevNodeIds[n]].end = 0;
		return {
			map: graph,
			table
		};
	}
	/**
	* Builds a segment from a specified data and mode.
	* If a mode is not specified, the more suitable will be used.
	*
	* @param  {String} data             Input data
	* @param  {Mode | String} modesHint Data mode
	* @return {Segment}                 Segment
	*/
	function buildSingleSegment(data, modesHint) {
		let mode;
		const bestMode = Mode.getBestModeForData(data);
		mode = Mode.from(modesHint, bestMode);
		if (mode !== Mode.BYTE && mode.bit < bestMode.bit) throw new Error("\"" + data + "\" cannot be encoded with mode " + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
		if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) mode = Mode.BYTE;
		switch (mode) {
			case Mode.NUMERIC: return new NumericData(data);
			case Mode.ALPHANUMERIC: return new AlphanumericData(data);
			case Mode.KANJI: return new KanjiData(data);
			case Mode.BYTE: return new ByteData(data);
		}
	}
	/**
	* Builds a list of segments from an array.
	* Array can contain Strings or Objects with segment's info.
	*
	* For each item which is a string, will be generated a segment with the given
	* string and the more appropriate encoding mode.
	*
	* For each item which is an object, will be generated a segment with the given
	* data and mode.
	* Objects must contain at least the property "data".
	* If property "mode" is not present, the more suitable mode will be used.
	*
	* @param  {Array} array Array of objects with segments data
	* @return {Array}       Array of Segments
	*/
	exports.fromArray = function fromArray(array) {
		return array.reduce(function(acc, seg) {
			if (typeof seg === "string") acc.push(buildSingleSegment(seg, null));
			else if (seg.data) acc.push(buildSingleSegment(seg.data, seg.mode));
			return acc;
		}, []);
	};
	/**
	* Builds an optimized sequence of segments from a string,
	* which will produce the shortest possible bitstream.
	*
	* @param  {String} data    Input string
	* @param  {Number} version QR Code version
	* @return {Array}          Array of segments
	*/
	exports.fromString = function fromString(data, version) {
		const graph = buildGraph(buildNodes(getSegmentsFromString(data, Utils.isKanjiModeEnabled())), version);
		const path = dijkstra.find_path(graph.map, "start", "end");
		const optimizedSegs = [];
		for (let i = 1; i < path.length - 1; i++) optimizedSegs.push(graph.table[path[i]].node);
		return exports.fromArray(mergeSegments(optimizedSegs));
	};
	/**
	* Splits a string in various segments with the modes which
	* best represent their content.
	* The produced segments are far from being optimized.
	* The output of this function is only used to estimate a QR Code version
	* which may contain the data.
	*
	* @param  {string} data Input string
	* @return {Array}       Array of segments
	*/
	exports.rawSplit = function rawSplit(data) {
		return exports.fromArray(getSegmentsFromString(data, Utils.isKanjiModeEnabled()));
	};
}));
// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var ECLevel = require_error_correction_level();
	var BitBuffer = require_bit_buffer();
	var BitMatrix = require_bit_matrix();
	var AlignmentPattern = require_alignment_pattern();
	var FinderPattern = require_finder_pattern();
	var MaskPattern = require_mask_pattern();
	var ECCode = require_error_correction_code();
	var ReedSolomonEncoder = require_reed_solomon_encoder();
	var Version = require_version();
	var FormatInfo = require_format_info();
	var Mode = require_mode();
	var Segments = require_segments();
	/**
	* QRCode for JavaScript
	*
	* modified by Ryan Day for nodejs support
	* Copyright (c) 2011 Ryan Day
	*
	* Licensed under the MIT license:
	*   http://www.opensource.org/licenses/mit-license.php
	*
	//---------------------------------------------------------------------
	// QRCode for JavaScript
	//
	// Copyright (c) 2009 Kazuhiko Arase
	//
	// URL: http://www.d-project.com/
	//
	// Licensed under the MIT license:
	//   http://www.opensource.org/licenses/mit-license.php
	//
	// The word "QR Code" is registered trademark of
	// DENSO WAVE INCORPORATED
	//   http://www.denso-wave.com/qrcode/faqpatent-e.html
	//
	//---------------------------------------------------------------------
	*/
	/**
	* Add finder patterns bits to matrix
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupFinderPattern(matrix, version) {
		const size = matrix.size;
		const pos = FinderPattern.getPositions(version);
		for (let i = 0; i < pos.length; i++) {
			const row = pos[i][0];
			const col = pos[i][1];
			for (let r = -1; r <= 7; r++) {
				if (row + r <= -1 || size <= row + r) continue;
				for (let c = -1; c <= 7; c++) {
					if (col + c <= -1 || size <= col + c) continue;
					if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) matrix.set(row + r, col + c, true, true);
					else matrix.set(row + r, col + c, false, true);
				}
			}
		}
	}
	/**
	* Add timing pattern bits to matrix
	*
	* Note: this function must be called before {@link setupAlignmentPattern}
	*
	* @param  {BitMatrix} matrix Modules matrix
	*/
	function setupTimingPattern(matrix) {
		const size = matrix.size;
		for (let r = 8; r < size - 8; r++) {
			const value = r % 2 === 0;
			matrix.set(r, 6, value, true);
			matrix.set(6, r, value, true);
		}
	}
	/**
	* Add alignment patterns bits to matrix
	*
	* Note: this function must be called after {@link setupTimingPattern}
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupAlignmentPattern(matrix, version) {
		const pos = AlignmentPattern.getPositions(version);
		for (let i = 0; i < pos.length; i++) {
			const row = pos[i][0];
			const col = pos[i][1];
			for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) matrix.set(row + r, col + c, true, true);
			else matrix.set(row + r, col + c, false, true);
		}
	}
	/**
	* Add version info bits to matrix
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupVersionInfo(matrix, version) {
		const size = matrix.size;
		const bits = Version.getEncodedBits(version);
		let row, col, mod;
		for (let i = 0; i < 18; i++) {
			row = Math.floor(i / 3);
			col = i % 3 + size - 8 - 3;
			mod = (bits >> i & 1) === 1;
			matrix.set(row, col, mod, true);
			matrix.set(col, row, mod, true);
		}
	}
	/**
	* Add format info bits to matrix
	*
	* @param  {BitMatrix} matrix               Modules matrix
	* @param  {ErrorCorrectionLevel}    errorCorrectionLevel Error correction level
	* @param  {Number}    maskPattern          Mask pattern reference value
	*/
	function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
		const size = matrix.size;
		const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
		let i, mod;
		for (i = 0; i < 15; i++) {
			mod = (bits >> i & 1) === 1;
			if (i < 6) matrix.set(i, 8, mod, true);
			else if (i < 8) matrix.set(i + 1, 8, mod, true);
			else matrix.set(size - 15 + i, 8, mod, true);
			if (i < 8) matrix.set(8, size - i - 1, mod, true);
			else if (i < 9) matrix.set(8, 15 - i - 1 + 1, mod, true);
			else matrix.set(8, 15 - i - 1, mod, true);
		}
		matrix.set(size - 8, 8, 1, true);
	}
	/**
	* Add encoded data bits to matrix
	*
	* @param  {BitMatrix}  matrix Modules matrix
	* @param  {Uint8Array} data   Data codewords
	*/
	function setupData(matrix, data) {
		const size = matrix.size;
		let inc = -1;
		let row = size - 1;
		let bitIndex = 7;
		let byteIndex = 0;
		for (let col = size - 1; col > 0; col -= 2) {
			if (col === 6) col--;
			while (true) {
				for (let c = 0; c < 2; c++) if (!matrix.isReserved(row, col - c)) {
					let dark = false;
					if (byteIndex < data.length) dark = (data[byteIndex] >>> bitIndex & 1) === 1;
					matrix.set(row, col - c, dark);
					bitIndex--;
					if (bitIndex === -1) {
						byteIndex++;
						bitIndex = 7;
					}
				}
				row += inc;
				if (row < 0 || size <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
	}
	/**
	* Create encoded codewords from data input
	*
	* @param  {Number}   version              QR Code version
	* @param  {ErrorCorrectionLevel}   errorCorrectionLevel Error correction level
	* @param  {ByteData} data                 Data input
	* @return {Uint8Array}                    Buffer containing encoded codewords
	*/
	function createData(version, errorCorrectionLevel, segments) {
		const buffer = new BitBuffer();
		segments.forEach(function(data) {
			buffer.put(data.mode.bit, 4);
			buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
			data.write(buffer);
		});
		const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
		if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) buffer.put(0, 4);
		while (buffer.getLengthInBits() % 8 !== 0) buffer.putBit(0);
		const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
		for (let i = 0; i < remainingByte; i++) buffer.put(i % 2 ? 17 : 236, 8);
		return createCodewords(buffer, version, errorCorrectionLevel);
	}
	/**
	* Encode input data with Reed-Solomon and return codewords with
	* relative error correction bits
	*
	* @param  {BitBuffer} bitBuffer            Data to encode
	* @param  {Number}    version              QR Code version
	* @param  {ErrorCorrectionLevel} errorCorrectionLevel Error correction level
	* @return {Uint8Array}                     Buffer containing encoded codewords
	*/
	function createCodewords(bitBuffer, version, errorCorrectionLevel) {
		const totalCodewords = Utils.getSymbolTotalCodewords(version);
		const dataTotalCodewords = totalCodewords - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
		const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
		const blocksInGroup1 = ecTotalBlocks - totalCodewords % ecTotalBlocks;
		const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
		const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
		const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
		const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
		const rs = new ReedSolomonEncoder(ecCount);
		let offset = 0;
		const dcData = new Array(ecTotalBlocks);
		const ecData = new Array(ecTotalBlocks);
		let maxDataSize = 0;
		const buffer = new Uint8Array(bitBuffer.buffer);
		for (let b = 0; b < ecTotalBlocks; b++) {
			const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
			dcData[b] = buffer.slice(offset, offset + dataSize);
			ecData[b] = rs.encode(dcData[b]);
			offset += dataSize;
			maxDataSize = Math.max(maxDataSize, dataSize);
		}
		const data = new Uint8Array(totalCodewords);
		let index = 0;
		let i, r;
		for (i = 0; i < maxDataSize; i++) for (r = 0; r < ecTotalBlocks; r++) if (i < dcData[r].length) data[index++] = dcData[r][i];
		for (i = 0; i < ecCount; i++) for (r = 0; r < ecTotalBlocks; r++) data[index++] = ecData[r][i];
		return data;
	}
	/**
	* Build QR Code symbol
	*
	* @param  {String} data                 Input string
	* @param  {Number} version              QR Code version
	* @param  {ErrorCorretionLevel} errorCorrectionLevel Error level
	* @param  {MaskPattern} maskPattern     Mask pattern
	* @return {Object}                      Object containing symbol data
	*/
	function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
		let segments;
		if (Array.isArray(data)) segments = Segments.fromArray(data);
		else if (typeof data === "string") {
			let estimatedVersion = version;
			if (!estimatedVersion) {
				const rawSegments = Segments.rawSplit(data);
				estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
			}
			segments = Segments.fromString(data, estimatedVersion || 40);
		} else throw new Error("Invalid data");
		const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
		if (!bestVersion) throw new Error("The amount of data is too big to be stored in a QR Code");
		if (!version) version = bestVersion;
		else if (version < bestVersion) throw new Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n");
		const dataBits = createData(version, errorCorrectionLevel, segments);
		const modules = new BitMatrix(Utils.getSymbolSize(version));
		setupFinderPattern(modules, version);
		setupTimingPattern(modules);
		setupAlignmentPattern(modules, version);
		setupFormatInfo(modules, errorCorrectionLevel, 0);
		if (version >= 7) setupVersionInfo(modules, version);
		setupData(modules, dataBits);
		if (isNaN(maskPattern)) maskPattern = MaskPattern.getBestMask(modules, setupFormatInfo.bind(null, modules, errorCorrectionLevel));
		MaskPattern.applyMask(maskPattern, modules);
		setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
		return {
			modules,
			version,
			errorCorrectionLevel,
			maskPattern,
			segments
		};
	}
	/**
	* QR Code
	*
	* @param {String | Array} data                 Input data
	* @param {Object} options                      Optional configurations
	* @param {Number} options.version              QR Code version
	* @param {String} options.errorCorrectionLevel Error correction level
	* @param {Function} options.toSJISFunc         Helper func to convert utf8 to sjis
	*/
	exports.create = function create(data, options) {
		if (typeof data === "undefined" || data === "") throw new Error("No input text");
		let errorCorrectionLevel = ECLevel.M;
		let version;
		let mask;
		if (typeof options !== "undefined") {
			errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
			version = Version.from(options.version);
			mask = MaskPattern.from(options.maskPattern);
			if (options.toSJISFunc) Utils.setToSJISFunction(options.toSJISFunc);
		}
		return createSymbol(data, version, errorCorrectionLevel, mask);
	};
}));
// node_modules/qrcode/lib/renderer/utils.js
var require_utils = /* @__PURE__ */ __commonJSMin(((exports) => {
	function hex2rgba(hex) {
		if (typeof hex === "number") hex = hex.toString();
		if (typeof hex !== "string") throw new Error("Color should be defined as hex string");
		let hexCode = hex.slice().replace("#", "").split("");
		if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) throw new Error("Invalid hex color: " + hex);
		if (hexCode.length === 3 || hexCode.length === 4) hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
			return [c, c];
		}));
		if (hexCode.length === 6) hexCode.push("F", "F");
		const hexValue = parseInt(hexCode.join(""), 16);
		return {
			r: hexValue >> 24 & 255,
			g: hexValue >> 16 & 255,
			b: hexValue >> 8 & 255,
			a: hexValue & 255,
			hex: "#" + hexCode.slice(0, 6).join("")
		};
	}
	exports.getOptions = function getOptions(options) {
		if (!options) options = {};
		if (!options.color) options.color = {};
		const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
		const width = options.width && options.width >= 21 ? options.width : void 0;
		const scale = options.scale || 4;
		return {
			width,
			scale: width ? 4 : scale,
			margin,
			color: {
				dark: hex2rgba(options.color.dark || "#000000ff"),
				light: hex2rgba(options.color.light || "#ffffffff")
			},
			type: options.type,
			rendererOpts: options.rendererOpts || {}
		};
	};
	exports.getScale = function getScale(qrSize, opts) {
		return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
	};
	exports.getImageWidth = function getImageWidth(qrSize, opts) {
		const scale = exports.getScale(qrSize, opts);
		return Math.floor((qrSize + opts.margin * 2) * scale);
	};
	exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
		const size = qr.modules.size;
		const data = qr.modules.data;
		const scale = exports.getScale(size, opts);
		const symbolSize = Math.floor((size + opts.margin * 2) * scale);
		const scaledMargin = opts.margin * scale;
		const palette = [opts.color.light, opts.color.dark];
		for (let i = 0; i < symbolSize; i++) for (let j = 0; j < symbolSize; j++) {
			let posDst = (i * symbolSize + j) * 4;
			let pxColor = opts.color.light;
			if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
				const iSrc = Math.floor((i - scaledMargin) / scale);
				const jSrc = Math.floor((j - scaledMargin) / scale);
				pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
			}
			imgData[posDst++] = pxColor.r;
			imgData[posDst++] = pxColor.g;
			imgData[posDst++] = pxColor.b;
			imgData[posDst] = pxColor.a;
		}
	};
}));
// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils();
	function clearCanvas(ctx, canvas, size) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (!canvas.style) canvas.style = {};
		canvas.height = size;
		canvas.width = size;
		canvas.style.height = size + "px";
		canvas.style.width = size + "px";
	}
	function getCanvasElement() {
		try {
			return document.createElement("canvas");
		} catch (e) {
			throw new Error("You need to specify a canvas element");
		}
	}
	exports.render = function render(qrData, canvas, options) {
		let opts = options;
		let canvasEl = canvas;
		if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
			opts = canvas;
			canvas = void 0;
		}
		if (!canvas) canvasEl = getCanvasElement();
		opts = Utils.getOptions(opts);
		const size = Utils.getImageWidth(qrData.modules.size, opts);
		const ctx = canvasEl.getContext("2d");
		const image = ctx.createImageData(size, size);
		Utils.qrToImageData(image.data, qrData, opts);
		clearCanvas(ctx, canvasEl, size);
		ctx.putImageData(image, 0, 0);
		return canvasEl;
	};
	exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
		let opts = options;
		if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
			opts = canvas;
			canvas = void 0;
		}
		if (!opts) opts = {};
		const canvasEl = exports.render(qrData, canvas, opts);
		const type = opts.type || "image/png";
		const rendererOpts = opts.rendererOpts || {};
		return canvasEl.toDataURL(type, rendererOpts.quality);
	};
}));
// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils();
	function getColorAttrib(color, attrib) {
		const alpha = color.a / 255;
		const str = attrib + "=\"" + color.hex + "\"";
		return alpha < 1 ? str + " " + attrib + "-opacity=\"" + alpha.toFixed(2).slice(1) + "\"" : str;
	}
	function svgCmd(cmd, x, y) {
		let str = cmd + x;
		if (typeof y !== "undefined") str += " " + y;
		return str;
	}
	function qrToPath(data, size, margin) {
		let path = "";
		let moveBy = 0;
		let newRow = false;
		let lineLength = 0;
		for (let i = 0; i < data.length; i++) {
			const col = Math.floor(i % size);
			const row = Math.floor(i / size);
			if (!col && !newRow) newRow = true;
			if (data[i]) {
				lineLength++;
				if (!(i > 0 && col > 0 && data[i - 1])) {
					path += newRow ? svgCmd("M", col + margin, .5 + row + margin) : svgCmd("m", moveBy, 0);
					moveBy = 0;
					newRow = false;
				}
				if (!(col + 1 < size && data[i + 1])) {
					path += svgCmd("h", lineLength);
					lineLength = 0;
				}
			} else moveBy++;
		}
		return path;
	}
	exports.render = function render(qrData, options, cb) {
		const opts = Utils.getOptions(options);
		const size = qrData.modules.size;
		const data = qrData.modules.data;
		const qrcodesize = size + opts.margin * 2;
		const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + " d=\"M0 0h" + qrcodesize + "v" + qrcodesize + "H0z\"/>";
		const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + " d=\"" + qrToPath(data, size, opts.margin) + "\"/>";
		const viewBox = "viewBox=\"0 0 " + qrcodesize + " " + qrcodesize + "\"";
		const svgTag = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (!opts.width ? "" : "width=\"" + opts.width + "\" height=\"" + opts.width + "\" ") + viewBox + " shape-rendering=\"crispEdges\">" + bg + path + "</svg>\n";
		if (typeof cb === "function") cb(null, svgTag);
		return svgTag;
	};
}));
// src/lib/promoKit.ts
var import_browser = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports) => {
	var canPromise = require_can_promise();
	var QRCode = require_qrcode();
	var CanvasRenderer = require_canvas();
	var SvgRenderer = require_svg_tag();
	function renderCanvas(renderFunc, canvas, text, opts, cb) {
		const args = [].slice.call(arguments, 1);
		const argsNum = args.length;
		const isLastArgCb = typeof args[argsNum - 1] === "function";
		if (!isLastArgCb && !canPromise()) throw new Error("Callback required as last argument");
		if (isLastArgCb) {
			if (argsNum < 2) throw new Error("Too few arguments provided");
			if (argsNum === 2) {
				cb = text;
				text = canvas;
				canvas = opts = void 0;
			} else if (argsNum === 3) {
				if (canvas.getContext && typeof cb === "undefined") {
					cb = opts;
					opts = void 0;
				} else {
					cb = opts;
					opts = text;
					text = canvas;
					canvas = void 0;
				}
			}
		} else {
			if (argsNum < 1) throw new Error("Too few arguments provided");
			if (argsNum === 1) {
				text = canvas;
				canvas = opts = void 0;
			} else if (argsNum === 2 && !canvas.getContext) {
				opts = text;
				text = canvas;
				canvas = void 0;
			}
			return new Promise(function(resolve, reject) {
				try {
					resolve(renderFunc(QRCode.create(text, opts), canvas, opts));
				} catch (e) {
					reject(e);
				}
			});
		}
		try {
			const data = QRCode.create(text, opts);
			cb(null, renderFunc(data, canvas, opts));
		} catch (e) {
			cb(e);
		}
	}
	exports.create = QRCode.create;
	exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
	exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
	exports.toString = renderCanvas.bind(null, function(data, _, opts) {
		return SvgRenderer.render(data, opts);
	});
})))(), 1);
/**
* Strips expressive TTS delivery tags (<laugh>, <gasp>, |yeah|, Host:, etc.)
* so burned-in video captions stay clean and easy to read on social feeds.
*/
function stripNarrationCueTags(raw) {
	return raw.replace(/<(?:laugh|gasp|sigh|breath|chuckle|pause|whisper|excited|warm|calm)>/gi, " ").replace(/<\/?(?:speak|prosody|break|emphasis|p|s)\b[^>]*>/gi, " ").replace(/\|[^|]{1,24}\|/g, " ").replace(/^(?:host|co[\s-]?host|narrator|speaker\s*[12]|[ab])\s*[:·-]\s*/i, "").replace(/\s+/g, " ").trim();
}
function splitIntoSubtitleChunks(text, maxChars = 62) {
	const clean = text.trim();
	if (!clean) return [];
	if (clean.length <= maxChars) return [clean];
	const words = clean.split(/\s+/).filter(Boolean);
	if (words.length <= 2) return [clean];
	const chunks = [];
	let current = words[0];
	for (let i = 1; i < words.length; i += 1) {
		const candidate = `${current} ${words[i]}`;
		const endsSentence = /[.!?።፤!]$/.test(current);
		if (candidate.length <= maxChars && !(endsSentence && current.length >= 24)) current = candidate;
		else {
			chunks.push(current);
			current = words[i];
		}
	}
	if (current) chunks.push(current);
	if (chunks.length >= 2 && chunks[chunks.length - 1].length < 16) {
		const last = chunks.pop();
		const prev = chunks[chunks.length - 1];
		if (prev.length + 1 + last.length <= maxChars + 14) chunks[chunks.length - 1] = `${prev} ${last}`;
		else chunks.push(last);
	}
	return chunks;
}
/**
* Resolves the active burned-in caption chunk for the current scene progress (0..1).
* Automatically supports 2-speaker Host/CoHost duo turns ("||") and single-narrator lines.
*/
function getActiveCaptionCue(rawSceneScript, sceneProgress) {
	const trimmed = rawSceneScript.trim();
	if (!trimmed) return null;
	const isDuo = /\|\|/.test(trimmed) || /(?:^|\n)\s*(?:host|co-?host)\s*:/i.test(trimmed);
	const segments = trimmed.split(/\s*\|\|\s*|\r?\n+/).map((s) => s.trim()).filter(Boolean);
	if (segments.length === 0) return null;
	const entries = [];
	segments.forEach((seg, idx) => {
		let speaker;
		if (isDuo) {
			if (/^(?:co-?host|speaker\s*2|b)\s*:/i.test(seg)) speaker = "CoHost";
			else if (/^(?:host|narrator|speaker\s*1|a)\s*:/i.test(seg)) speaker = "Host";
			else speaker = idx % 2 === 0 ? "Host" : "CoHost";
		}
		const clean = stripNarrationCueTags(seg);
		if (!clean) return;
		const chunks = splitIntoSubtitleChunks(clean, 62);
		for (const chunk of chunks) entries.push({
			speaker,
			text: chunk,
			weight: Math.max(12, chunk.length)
		});
	});
	if (entries.length === 0) return null;
	const target = Math.max(0, Math.min(1, (sceneProgress - .04) / .92)) * entries.reduce((sum, item) => sum + item.weight, 0);
	let cursor = 0;
	for (let i = 0; i < entries.length; i += 1) {
		const item = entries[i];
		const nextCursor = cursor + item.weight;
		if (target <= nextCursor || i === entries.length - 1) {
			const localP = item.weight > 0 ? Math.max(0, Math.min(1, (target - cursor) / item.weight)) : 1;
			return {
				speaker: item.speaker,
				text: item.text,
				chunkProgress: localP
			};
		}
		cursor = nextCursor;
	}
	const last = entries[entries.length - 1];
	return {
		speaker: last.speaker,
		text: last.text,
		chunkProgress: 1
	};
}
/**
* Generates deterministic subtle phone UI sound effect cues aligned to each scene's
* animated taps, notifications, incoming rings, and completion moments.
*/
function buildPromoSfxTimeline(scenes) {
	const events = [];
	for (const scene of scenes) {
		const s = scene.startSec;
		const d = Math.max(.5, scene.durationSec);
		const at = (frac, kind, gain) => {
			const timeSec = Number((s + d * Math.max(.02, Math.min(.95, frac))).toFixed(3));
			events.push({
				timeSec,
				kind,
				gain
			});
		};
		switch (scene.id) {
			case "story_interview_call":
				at(.1, "vibrate", .72);
				at(.18, "ring", .76);
				at(.54, "callConnect", .8);
				break;
			case "story_interview_schedule":
				at(.32, "tap", .78);
				at(.46, "dtmf", .65);
				at(.66, "chime", .74);
				break;
			case "story_interview_saved":
				at(.14, "vibrate", .65);
				at(.2, "chime", .85);
				at(.48, "tap", .8);
				at(.76, "callConnect", .8);
				break;
			case "story_birthday_alert":
				at(.14, "vibrate", .62);
				at(.2, "smsPop", .86);
				at(.52, "tap", .76);
				break;
			case "story_birthday_compose":
				at(.28, "tap", .72);
				at(.44, "tap", .8);
				break;
			case "story_birthday_sent":
				at(.22, "smsPop", .85);
				at(.36, "success", .82);
				break;
			case "story_emergency_panic":
				at(.12, "vibrate", .82);
				at(.18, "alert", .8);
				at(.5, "tap", .82);
				break;
			case "story_emergency_dial":
				at(.28, "dtmf", .75);
				at(.4, "dtmf", .78);
				at(.52, "dtmf", .82);
				break;
			case "story_emergency_connected":
				at(.2, "ring", .68);
				at(.56, "callConnect", .86);
				break;
			case "story_selam_quiet":
				at(.16, "vibrate", .6);
				at(.22, "smsPop", .8);
				break;
			case "story_selam_insight":
				at(.46, "tap", .8);
				break;
			case "story_selam_reconnect":
				at(.2, "callConnect", .82);
				at(.42, "success", .78);
				break;
			case "story_holiday_calendar":
				at(.36, "whoosh", .58);
				at(.5, "tap", .78);
				break;
			case "story_holiday_detail":
				at(.42, "tap", .78);
				at(.68, "chime", .74);
				break;
			case "story_holiday_wishes":
				at(.36, "tap", .76);
				at(.62, "smsPop", .84);
				at(.76, "success", .82);
				break;
			case "story_interview_cta":
			case "story_birthday_cta":
			case "story_emergency_cta":
			case "story_selam_cta":
			case "story_holiday_cta":
				at(.22, "success", .84);
				break;
			case "hook":
				at(.14, "vibrate", .58);
				at(.22, "chime", .76);
				break;
			case "ussd":
				at(.22, "dtmf", .72);
				at(.34, "dtmf", .74);
				at(.46, "dtmf", .78);
				at(.64, "smsPop", .75);
				break;
			case "hotlines":
				at(.14, "vibrate", .76);
				at(.2, "alert", .78);
				at(.48, "dtmf", .8);
				at(.66, "callConnect", .78);
				break;
			case "birthdayWish":
				at(.16, "smsPop", .82);
				at(.48, "tap", .78);
				at(.7, "chime", .74);
				break;
			case "missedReminders":
				at(.14, "vibrate", .74);
				at(.22, "ring", .7);
				at(.52, "tap", .78);
				break;
			case "reports":
				at(.38, "cameraShutter", .8);
				at(.76, "success", .8);
				break;
			case "profileSetup":
				at(.36, "tap", .78);
				at(.49, "success", .84);
				at(.68, "chime", .72);
				break;
			case "savedContacts":
				at(.2, "smsPop", .72);
				at(.52, "tap", .8);
				at(.66, "chime", .74);
				break;
			case "privacy":
				at(.14, "tap", .65);
				at(.26, "tap", .68);
				at(.38, "tap", .7);
				at(.5, "tap", .74);
				at(.62, "success", .86);
				break;
			case "shotcraft_spotlight":
				at(.08, "whoosh", .68);
				at(.22, "vibrate", .62);
				at(.3, "smsPop", .84);
				break;
			case "shotcraft_deck_deal":
				at(.18, "whoosh", .72);
				at(.28, "tap", .72);
				at(.37, "tap", .74);
				at(.45, "tap", .76);
				at(.52, "tap", .78);
				at(.6, "chime", .76);
				break;
			case "shotcraft_gauge_etb":
				at(.1, "whoosh", .64);
				at(.36, "dtmf", .62);
				at(.62, "chime", .8);
				break;
			case "shotcraft_crash_holiday":
				at(.06, "impact", .86);
				at(.2, "vibrate", .64);
				at(.34, "smsPop", .84);
				at(.52, "chime", .76);
				break;
			case "shotcraft_bill_slider":
				at(.12, "whoosh", .74);
				at(.56, "smsPop", .82);
				break;
			case "shotcraft_dual_sim_orbit":
				at(.12, "whoosh", .68);
				at(.34, "dtmf", .7);
				at(.46, "dtmf", .72);
				at(.64, "callConnect", .78);
				break;
			case "shotcraft_calendar_crane":
				at(.1, "whoosh", .66);
				at(.34, "tap", .74);
				at(.58, "chime", .78);
				break;
			case "shotcraft_emergency_radar":
				at(.08, "vibrate", .82);
				at(.16, "alert", .84);
				at(.42, "dtmf", .78);
				at(.64, "callConnect", .84);
				break;
			case "shotcraft_quiet_stack":
				at(.12, "vibrate", .72);
				at(.24, "ring", .72);
				at(.52, "tap", .8);
				at(.68, "callConnect", .8);
				break;
			case "shotcraft_top_callers":
				at(.12, "whoosh", .62);
				at(.3, "tap", .72);
				at(.46, "tap", .74);
				at(.62, "chime", .8);
				break;
			case "shotcraft_privacy_vault":
				at(.08, "impact", .78);
				at(.24, "dtmf", .66);
				at(.36, "dtmf", .7);
				at(.52, "cameraShutter", .72);
				at(.66, "success", .82);
				break;
			case "shotcraft_update_hero":
				at(.08, "whoosh", .72);
				at(.18, "impact", .8);
				at(.36, "tap", .72);
				at(.52, "tap", .74);
				at(.68, "chime", .8);
				break;
			case "shotcraft_update_speed":
				at(.1, "whoosh", .7);
				at(.42, "smsPop", .82);
				at(.72, "success", .84);
				break;
			case "shotcraft_update_ui":
				at(.14, "tap", .7);
				at(.3, "tap", .74);
				at(.46, "tap", .78);
				at(.66, "chime", .82);
				break;
			case "shotcraft_wordmark_outro":
				at(.1, "whoosh", .64);
				at(.28, "success", .86);
				break;
			case "exp_he_spark":
				at(.06, "riser", .72);
				at(.32, "impact", .86);
				at(.48, "tick", .74);
				at(.76, "smsPop", .8);
				break;
			case "exp_he_triplet":
				at(.06, "impact", .82);
				at(.35, "whoosh", .76);
				at(.39, "impact", .8);
				at(.68, "whoosh", .76);
				at(.72, "chime", .82);
				break;
			case "exp_he_signature":
				at(.1, "whoosh", .72);
				at(.34, "tap", .82);
				at(.54, "tick", .7);
				at(.74, "success", .84);
				break;
			case "exp_he_outro":
				at(.08, "whoosh", .68);
				at(.26, "success", .88);
				break;
			case "exp_eng_station_log":
				at(.12, "smsPop", .8);
				at(.26, "ring", .7);
				at(.68, "whoosh", .68);
				break;
			case "exp_eng_station_birr":
				at(.14, "tick", .72);
				at(.36, "tick", .74);
				at(.58, "tick", .76);
				at(.78, "chime", .78);
				break;
			case "exp_eng_station_wish":
				at(.16, "tap", .78);
				at(.46, "smsPop", .82);
				at(.68, "success", .84);
				break;
			case "exp_eng_pullback":
				at(.1, "riser", .66);
				at(.44, "whoosh", .72);
				at(.6, "success", .86);
				break;
			case "exp_def_hook":
				at(.12, "whoosh", .68);
				at(.48, "chime", .76);
				break;
			case "exp_def_typing_search":
				at(.14, "typing", .74);
				at(.52, "smsPop", .8);
				at(.74, "tap", .74);
				break;
			case "exp_def_schedule_wish":
				at(.2, "tap", .78);
				at(.48, "chime", .82);
				at(.74, "success", .8);
				break;
			case "exp_def_close":
				at(.12, "whoosh", .65);
				at(.34, "success", .86);
				break;
			default: at(.4, "tap", .76);
		}
	}
	return events.sort((a, b) => a.timeSec - b.timeSec);
}
/**
* Strictly validates an https:// URL for the end-card QR code (prevents unsafe schemes).
*/
function sanitizePromoQrUrl(raw) {
	const trimmed = raw.trim();
	if (!trimmed || trimmed.length > 240) return null;
	const candidate = /^https?:\/\//i.test(trimmed) || /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "https:") return null;
		if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
		return parsed.toString();
	} catch {
		return null;
	}
}
function formatPromoQrDisplayLabel(safeUrl) {
	return safeUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
}
/**
* Synchronously computes a crisp QR code module grid suitable for Canvas rendering
* during both live preview and high-speed WebCodecs MP4 export.
*/
function buildPromoQrMatrix(rawUrl) {
	const safeUrl = sanitizePromoQrUrl(rawUrl);
	if (!safeUrl) return null;
	try {
		const qr = import_browser.create(safeUrl, { errorCorrectionLevel: "M" });
		const size = qr.modules.size;
		const rawData = qr.modules.data;
		const data = new Uint8Array(size * size);
		for (let i = 0; i < data.length; i += 1) data[i] = rawData[i] ? 1 : 0;
		return {
			size,
			data
		};
	} catch {
		return null;
	}
}
var STORY_SOCIAL_COPY = {
	interview: {
		am: "💼 የሥራ ቃለ መጠይቅ ጥሪዎን እንዳይረሱ! ሰኞ ቀን የመጣውን የHR ጥሪ በ1 ንክኪ ቀጠሮ ያስይዙ፤ 15 ደቂቃ ቀድሞ አስታውሶዎት ዕድልዎን ያድናል።",
		en: "💼 Never miss a career-changing callback. Turn any HR call into a scheduled reminder in one tap — with a 15-minute early alert right on your phone.",
		extraTags: [
			"#JobInterview",
			"#AddisJobs",
			"#ProductivityET"
		]
	},
	birthday: {
		am: "🎂 የቅርብ ጓደኛዎን ልደት መቼም እንዳይረሱ! ጠዋት 2:00 ሰዓት አስታውሶዎት ውብ የአማርኛ መልካም ምኞት በ1 ንክኪ በቴሌግራም ይላኩ።",
		en: "🎂 Be the very first friend to remember! Get an 8:00 AM alert and send a warm Amharic or English birthday wish over Telegram or SMS in two seconds.",
		extraTags: [
			"#MelkamLidet",
			"#EthiopianBirthdays",
			"#Friendship"
		]
	},
	emergency: {
		am: "🚨 በድንገተኛ ጊዜ ሰከንዶች ወሳኝ ናቸው! ያለ ኢንተርኔትም 907 አምቡላንስ፣ 991 ፖሊስ እና 939 እሳት አደጋን በ1 ንክኪ ይደውሉ።",
		en: "🚨 When seconds matter, don’t search online. Reach 907 Ambulance, 991 Police, and 939 Fire in one tap — works 100% offline across Ethiopia.",
		extraTags: [
			"#EthiopiaSafety",
			"#EmergencyHotlines",
			"#AddisAbaba"
		]
	},
	quietSelam: {
		am: "📞 በሥራ ብዛት የቀድሞ ጓደኛዎን ሳይደውሉ 45 ቀን አለፈ? የኮል አናላይዘር Quiet Contacts ቀስ ብሎ አስታውሶዎት ወዳጅነትዎን ያድሳል።",
		en: "📞 Busy weeks make it easy to lose touch. Quiet Contacts gently spots overdue close friends so one tap brings back the laughter.",
		extraTags: [
			"#StayConnected",
			"#EthiopianCommunity",
			"#CallAnalyzer"
		]
	},
	holiday: {
		am: "📅 ባለ 13 ወር የኢትዮጵያ ካላንደር እና የበዓል መልካም ምኞቶች በአንድ አፕ! ከእንቁጣጣሽ እስከ ገና እና ፋሲካ በ1 ንክኪ ለቤተሰብ ይላኩ።",
		en: "📅 Dual 13-month Ethiopian & Gregorian calendar + ready-made Amharic holiday wishes in one app. Greet family for Enkutatash, Meskel, Genna & Fasika in seconds.",
		extraTags: [
			"#EthiopianCalendar",
			"#MelkamBeal",
			"#Ethiopia"
		]
	}
};
var SHOTCRAFT_PACK_SOCIAL_COPY = {
	launchHero: {
		am: "🎬 ኮል አናላይዘር ኢትዮጵያ — በየጠዋቱ 2:00 ሰዓት የትናንት ጥሪ ማጠቃለያ፣ የኢትዮጵያ በዓላት ምኞት፣ Dual-SIM (ETC & Safaricom) የETB ወጪ ክትትል እና 100% በስልክዎ ብቻ የሚቀመጥ ግላዊነት!",
		en: "🎬 Call Analyzer - ETH — 8:00 AM Morning Call Recaps, Ethiopian Holiday Pop Wishes, Dual-SIM (ETC & Safaricom) ETB tracking, and 100% on-device privacy!",
		extraTags: [
			"#MorningRecap",
			"#MelkamBeal",
			"#DualSIM"
		]
	},
	moneySaver: {
		am: "💸 ወርሃዊ የስልክ ሂሳብዎ የት እንደሚሄድ ይወቁ! ኢትዮ ቴሌኮም እና ሳፋሪኮምን ጎን ለጎን በማነጻጸር በየወሩ ከ1,400 ብር በላይ ይቆጥቡ።",
		en: "💸 Stop guessing your monthly airtime bill! Compare Ethio Telecom vs Safaricom Dual-SIM costs side-by-side and save 1,400+ ETB every month.",
		extraTags: [
			"#SaveETB",
			"#DualSIM",
			"#AirtimeTracker"
		]
	},
	holidaysSafety: {
		am: "🇪🇹 ባለ 13 ወር የኢትዮጵያ ካላንደር + የበዓል ምኞት ካርዶች + 991/907 የአደጋ ጊዜ ቁጥሮች ያለ ኢንተርኔት በአንድ አፕ!",
		en: "🇪🇹 13-month Ethiopian Calendar, 1-tap holiday wishes, and offline 991/907 emergency speed dials — built for everyday life in Ethiopia.",
		extraTags: [
			"#EthiopianCalendar",
			"#MelkamBeal",
			"#OfflineSafety"
		]
	},
	relationshipsPrivacy: {
		am: "🔐 ለረጅም ጊዜ ያልተደወለላቸውን ቤተሰብ ያስታውሱ፣ ዋና ደዋዮችዎን ይወቁ — ሁሉም መረጃ 100% በስልክዎ ብቻ በPIN ተቆልፎ ይቀመጣል።",
		en: "🔐 Reconnect with quiet family ties and spot your top callers — with 100% local, PIN-locked privacy and zero cloud uploads.",
		extraTags: [
			"#PrivacyFirst",
			"#ZeroCloud",
			"#StayConnected"
		]
	},
	newVersionUpdate: {
		am: `🚀 አዲሱ የCall Analyzer - ETH v${APP_VERSION} ማሻሻያ ወጥቷል! ፈጣን የፕሮፋይል ዝግጅት (ስም፣ ስልክ፣ ባዮ እና አቫታር)፣ በSaved Contacts ላይ Wish/Schedule/Details ከፊት (Compact ወይም Labeled)፣ ራስ-ሰር የ5 ደቂቃ Fingerprint/PIN መቆለፊያ እና ትልቅ Outfit ፊደል — ዛሬውኑ ያዘምኑ!`,
		en: `🚀 Call Analyzer - ETH v${APP_VERSION} is live! Guided profile setup with instant saving, cleaner Saved Contacts with front Wish/Schedule/Details (Compact or Labeled in Appearance), auto 5-min Fingerprint/PIN App Lock & Large Outfit defaults — update today!`,
		extraTags: [
			`#v${APP_VERSION.replace(/\./g, "")}`,
			"#NewUpdate",
			"#AppUpdate"
		]
	}
};
var EXPLAINER_PACK_SOCIAL_COPY = {
	highEnergy: {
		am: "⚡ ኮል አናላይዘር ኢትዮጵያ — በ15 ሰከንድ! የኢትዮ ቴሌኮም እና ሳፋሪኮም ጥሪዎችዎን ይከታተሉ፣ ብር ይቆጥቡ፣ መረጃዎ 100% በስልክዎ ላይ ይቆይ!",
		en: "⚡ Call Analyzer - ETH in 15 seconds: track every call, save more ETB across Dual-SIM, and keep 100% of your history strictly local on your phone!",
		extraTags: [
			"#MotionGraphics",
			"#DualSIM",
			"#CallAnalyzerETH"
		]
	},
	engaging: {
		am: "🔄 ከገቢ ጥሪ እስከ የብር ወጪ ስሌት እና የኢትዮጵያ በዓል ምኞት — ሁሉም በአንድ የተሳሰረ ፈጣን ገጽታ!",
		en: "🔄 Watch one call glide straight from SIM detection into live ETB spend and 1-tap Ethiopian holiday wishes — one seamless workflow!",
		extraTags: [
			"#WorkflowDemo",
			"#EthiopianCalendar",
			"#DualSIM"
		]
	},
	defaultDemo: {
		am: "📱 እያንዳንዱን የኢትዮጵያ ጥሪ በንጹህ እና በቅርብ ገጽታ ይመልከቱ — ፈጣን ፍለጋ፣ የመልሶ መደወያ ቀጠሮ እና የግል ፒን ጥበቃ!",
		en: "📱 Up-close walkthrough of Call Analyzer - ETH: instant search, Dual-SIM ETB cost clarity, callback scheduling & 13-month Ethiopian Calendar.",
		extraTags: [
			"#ProductDemo",
			"#PrivacyFirst",
			"#AndroidEthiopia"
		]
	}
};
function buildSocialPostCaption(opts) {
	const safeUrl = sanitizePromoQrUrl(opts.downloadUrl) ?? "https://t.me/callanalyzer_eth";
	const handle = opts.socialHandle.trim() || "t.me/callanalyzer_eth";
	const cta = opts.ctaText.trim() || `Download Call Analyzer - ETH`;
	const featureAm = "📱 እያንዳንዱን ጥሪ እና የብር ወጪ በግልጽ ይቆጣጠሩ! የኢትዮ ቴሌኮም እና ሳፋሪኮም Dual-SIM ትንታኔ፣ USSD ኮዶች፣ የአደጋ ጊዜ ቁጥሮች፣ የኢትዮጵያ ካላንደር እና 100% በስልክዎ ብቻ የሚቀመጥ ሚስጥራዊነት።";
	const featureEn = "📱 Know every call. Track every Birr. Dual-SIM Ethio Telecom & Safaricom analytics, 1-tap USSD, offline 991/907 hotlines, 13-month Ethiopian Calendar & 100% private on-device storage.";
	const shotcraftCopy = SHOTCRAFT_PACK_SOCIAL_COPY[opts.shotCraftPackId ?? "launchHero"];
	const explainerCopy = EXPLAINER_PACK_SOCIAL_COPY[opts.explainerPackId ?? "highEnergy"];
	const bodyAm = opts.contentType === "story" ? STORY_SOCIAL_COPY[opts.storyId].am : opts.contentType === "shotcraft" ? shotcraftCopy.am : opts.contentType === "explainer" ? explainerCopy.am : featureAm;
	const bodyEn = opts.contentType === "story" ? STORY_SOCIAL_COPY[opts.storyId].en : opts.contentType === "shotcraft" ? shotcraftCopy.en : opts.contentType === "explainer" ? explainerCopy.en : featureEn;
	const baseTags = [
		"#CallAnalyzerETH",
		"#EthiopiaTech",
		"#EthioTelecom",
		"#SafaricomEthiopia",
		"#AndroidEthiopia",
		"#AddisAbaba"
	];
	const extraTags = opts.contentType === "story" ? STORY_SOCIAL_COPY[opts.storyId].extraTags : opts.contentType === "shotcraft" ? shotcraftCopy.extraTags : opts.contentType === "explainer" ? explainerCopy.extraTags : [
		"#DualSIM",
		"#EthiopianApps",
		"#PrivacyFirst"
	];
	const hashtags = [...baseTags, ...extraTags].join(" ");
	const parts = [];
	if (opts.lang === "both") parts.push(bodyAm, "", bodyEn);
	else if (opts.lang === "am") parts.push(bodyAm);
	else parts.push(bodyEn);
	parts.push("", `📲 ${cta}`, `👉 ${safeUrl} (${handle})`, "", hashtags);
	return parts.join("\n");
}
// src/lib/promoExplainerRenderer.ts
var PROMO_EXPLAINER_SCENE_CATALOG = {
	exp_he_spark: {
		id: "exp_he_spark",
		shortTitle: "Spark Flood & Slam",
		styleTag: "128 BPM · spark-flood",
		durationSec: 3.6,
		summary: "Dark technical grid ignites into a full-screen brand flood and masked wordmark slam"
	},
	exp_he_triplet: {
		id: "exp_he_triplet",
		shortTitle: "Kinetic Triplet",
		styleTag: "128 BPM · beat-triplet",
		durationSec: 3.6,
		summary: "Beat-locked kinetic trio: TRACK CALLS, SAVE BIRR (viewfinder), and 100% LOCAL"
	},
	exp_he_signature: {
		id: "exp_he_signature",
		shortTitle: "3D Field & UI Tap",
		styleTag: "128 BPM · micro-moment",
		durationSec: 4,
		summary: "Rippling 3D prism field + tilted floating UI card with live ETB progress toggle"
	},
	exp_he_outro: {
		id: "exp_he_outro",
		shortTitle: "Morph Ring & QR Close",
		styleTag: "128 BPM · morph-lockup",
		durationSec: 4,
		summary: "Ring pulse collapses into brand dot, Telegram CTA pill, and scannable QR lockup"
	},
	exp_eng_station_log: {
		id: "exp_eng_station_log",
		shortTitle: "Station 1 · Call Orb",
		styleTag: "One-Take · station-1",
		durationSec: 4,
		summary: "Hero orange orb pops from toggle and activates incoming Dual-SIM call log card"
	},
	exp_eng_station_birr: {
		id: "exp_eng_station_birr",
		shortTitle: "Station 2 · ETB Slider",
		styleTag: "One-Take · station-2",
		durationSec: 4,
		summary: "Hero orb glides across tariff track pushing ETC & Safaricom ETB breakdown live"
	},
	exp_eng_station_wish: {
		id: "exp_eng_station_wish",
		shortTitle: "Station 3 · Holiday Wish",
		styleTag: "One-Take · station-3",
		durationSec: 4,
		summary: "Orb bounces onto Ethiopian Calendar Genna tag and triggers 1-tap Melkam Beal send"
	},
	exp_eng_pullback: {
		id: "exp_eng_pullback",
		shortTitle: "Full Course Pull-Out",
		styleTag: "One-Take · world-reveal",
		durationSec: 4,
		summary: "Camera zooms out to reveal the entire connected workflow path + Telegram QR"
	},
	exp_def_hook: {
		id: "exp_def_hook",
		shortTitle: "Editorial Camera Push",
		styleTag: "Demo · push-in",
		durationSec: 4.2,
		summary: "Clean editorial headline pushes straight into up-close Call Analyzer ETH dashboard"
	},
	exp_def_typing_search: {
		id: "exp_def_typing_search",
		shortTitle: "Macro Search & Filter",
		styleTag: "Demo · macro-type",
		durationSec: 5.2,
		summary: "Close-up live search typing \"Selam\" filtering Ethio Telecom & Safaricom logs"
	},
	exp_def_schedule_wish: {
		id: "exp_def_schedule_wish",
		shortTitle: "Macro Schedule & Wish",
		styleTag: "Demo · macro-action",
		durationSec: 5.2,
		summary: "Close-up callback reminder toggle + 13-month Ethiopian Calendar wish drawer"
	},
	exp_def_close: {
		id: "exp_def_close",
		shortTitle: "Studio Brand & QR Close",
		styleTag: "Demo · clean-close",
		durationSec: 5.4,
		summary: `Calm studio pull-back to Call Analyzer ETH v${APP_VERSION}, privacy shield & QR`
	}
};
var PROMO_EXPLAINER_PACKS = [
	{
		id: "highEnergy",
		title: "01. High-Energy Hype Reel (15s)",
		shortLabel: "High-Energy 15s",
		skillName: "explainer-high-energy",
		tagline: "Beat-locked kinetic type, spark flood, 3D field & UI micro-moment built for Reels & TikTok.",
		defaultHeadline: "EVERY CALL. EVERY BIRR.",
		scenes: [
			PROMO_EXPLAINER_SCENE_CATALOG.exp_he_spark,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_he_triplet,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_he_signature,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_he_outro
		]
	},
	{
		id: "engaging",
		title: "02. One-Take Workflow Journey (16s)",
		shortLabel: "One-Take Story",
		skillName: "explainer-engaging",
		tagline: "Continuous one-take camera following a single hero orb across call logs, ETB tariffs & holiday wishes.",
		defaultHeadline: "From Ring to Clear Insight.",
		scenes: [
			PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_log,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_birr,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_wish,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_pullback
		]
	},
	{
		id: "defaultDemo",
		title: "03. Up-Close Product Demo (20s)",
		shortLabel: "Product Demo",
		skillName: "explainer-default",
		tagline: "Clean editorial demo: smooth camera push-ins, macro live typing search, scheduling & QR close.",
		defaultHeadline: "Every Ethiopian call, decoded.",
		scenes: [
			PROMO_EXPLAINER_SCENE_CATALOG.exp_def_hook,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_def_typing_search,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_def_schedule_wish,
			PROMO_EXPLAINER_SCENE_CATALOG.exp_def_close
		]
	}
];
function getPromoExplainerPackById(id) {
	return PROMO_EXPLAINER_PACKS.find((p) => p.id === id) ?? PROMO_EXPLAINER_PACKS[0];
}
function isPromoExplainerSceneId(id) {
	return Object.prototype.hasOwnProperty.call(PROMO_EXPLAINER_SCENE_CATALOG, id);
}
var AMHARIC_EXPLAINER_SCENE_LINES = {
	exp_he_spark: "ኮል አናላይዘር ኢትዮጵያ — የጥሪ ታሪክዎን እና ወጪዎን በቅጽበት ይቆጣጠሩ!",
	exp_he_triplet: "ጥሪዎችን ይከታተሉ፣ ብር ይቆጥቡ፣ መቶ በመቶ በስልክዎ ላይ በደህንነት ይጠብቁ!",
	exp_he_signature: "የኢትዮ ቴሌኮም እና ሳፋሪኮም ሲሞችዎን ውጤት በአንድ ንክኪ በግልጽ ይመልከቱ።",
	exp_he_outro: "ኮል አናላይዘር ኢትዮጵያ — ዛሬውኑ በቴሌግራም በነጻ ያውርዱት!",
	exp_eng_station_log: "ማንኛውም ጥሪ ሲገባ፣ ኮል አናላይዘር ሲሙን እና ቆይታውን ወዲያውኑ ይመዘግባል።",
	exp_eng_station_birr: "በመቀጠል የሁለቱንም ሲም የብር ወጪ እና ታሪፍ በትክክል ያሰላል።",
	exp_eng_station_wish: "የኢትዮጵያ በዓላት ሲደርሱም፣ መልካም ምኞት በአንድ ንክኪ ለወዳጆችዎ ይልካል።",
	exp_eng_pullback: "ከጥሪ እስከ ሪፖርት — ሁሉም በአንድ የተሳሰረ ዘመናዊ ገጽታ ላይ።",
	exp_def_hook: "እያንዳንዱን የኢትዮጵያ ጥሪ፣ በንጹህ እና በቀላል ገጽታ ይረዱ።",
	exp_def_typing_search: "ስም ወይም ቁጥር በመጻፍ የጥሪ ታሪክዎን እና የሲም ወጪዎን በሰከንድ ይፈልጉ።",
	exp_def_schedule_wish: "የመልሶ መደወያ ቀጠሮ ያስይዙ፤ ባለ 13 ወር የኢትዮጵያ ካላንደርም አብሮዎት አለ።",
	exp_def_close: "ኮል አናላይዘር ኢትዮጵያ — መቶ በመቶ የግል መረጃ ጥበቃ። አሁኑኑ ይጫኑት!"
};
var ENGLISH_EXPLAINER_SCENE_LINES = {
	exp_he_spark: "Call Analyzer Ethiopia — every call and every Birr decoded at speed.",
	exp_he_triplet: "Track every call. Save more Birr. Keep 100% of your data on your device.",
	exp_he_signature: "Flip one switch to compare Ethio Telecom and Safaricom spend live.",
	exp_he_outro: `Download Call Analyzer Ethiopia v${APP_VERSION} free on Telegram today.`,
	exp_eng_station_log: "Every incoming call lands cleanly with SIM 1 or SIM 2 tagged automatically.",
	exp_eng_station_birr: "Slide straight into real-time Ethiopian Birr cost and bundle tracking.",
	exp_eng_station_wish: "Jump seamlessly to Ethiopian Calendar holidays and send wishes in one tap.",
	exp_eng_pullback: "One connected workflow — calls, tariffs, and relationships in sync.",
	exp_def_hook: "Every Ethiopian call, decoded inside one calm, lightning-fast workspace.",
	exp_def_typing_search: "Type any name to filter Dual-SIM calls, durations, and Birr spend instantly.",
	exp_def_schedule_wish: "Lock a callback reminder and check Ethiopian holidays without switching apps.",
	exp_def_close: `Call Analyzer Ethiopia v${APP_VERSION} — 100% private on-device. Scan to get started.`
};
var SANS$3 = "\"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif";
var MONO$3 = "\"JetBrains Mono\", ui-monospace, monospace";
function clamp01$2(v) {
	return Math.max(0, Math.min(1, v));
}
function lerp$2(a, b, t) {
	return a + (b - a) * t;
}
function easeOutCubic$2(t) {
	const x = clamp01$2(t);
	return 1 - Math.pow(1 - x, 3);
}
function easeOutExpo$1(t) {
	const x = clamp01$2(t);
	return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}
function easeInOutCubic$1(t) {
	const x = clamp01$2(t);
	return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function easeOutBack$2(t) {
	const x = clamp01$2(t);
	return 1 + 2.65 * Math.pow(x - 1, 3) + 1.65 * Math.pow(x - 1, 2);
}
function roundRectPath$2(ctx, x, y, w, h, r) {
	const radius = Math.max(0, Math.min(r, w / 2, h / 2));
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function ellipsize(ctx, text, maxW) {
	if (maxW <= 0) return "";
	if (ctx.measureText(text).width <= maxW) return text;
	let s = text;
	while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
	return `${s.trimEnd()}…`;
}
function drawFittedText$1(ctx, text, x, y, maxW, weight, size, family) {
	let activeSize = Math.max(10, Math.round(size));
	const minSize = Math.max(10, Math.round(size * .58));
	ctx.font = `${weight} ${activeSize}px ${family}`;
	const measured = ctx.measureText(text).width;
	if (measured > maxW && measured > 0) {
		activeSize = Math.max(minSize, Math.floor(activeSize * (maxW / measured)));
		ctx.font = `${weight} ${activeSize}px ${family}`;
	}
	ctx.fillText(ellipsize(ctx, text, maxW), x, y);
}
function drawGridStage(ctx, W, H, dark, gridAlpha = .08) {
	const grad = ctx.createLinearGradient(0, 0, 0, H);
	if (dark) {
		grad.addColorStop(0, "#070B14");
		grad.addColorStop(1, "#0D1528");
	} else {
		grad.addColorStop(0, "#F7F9FC");
		grad.addColorStop(1, "#E9EFF7");
	}
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, W, H);
	ctx.save();
	ctx.strokeStyle = dark ? `rgba(255,255,255,${gridAlpha})` : `rgba(8,36,107,${gridAlpha * .85})`;
	ctx.lineWidth = 1;
	const step = Math.max(36, Math.round(Math.min(W, H) * .065));
	for (let x = step; x < W; x += step) {
		ctx.beginPath();
		ctx.moveTo(x, 0);
		ctx.lineTo(x, H);
		ctx.stroke();
	}
	for (let y = step; y < H; y += step) {
		ctx.beginPath();
		ctx.moveTo(0, y);
		ctx.lineTo(W, y);
		ctx.stroke();
	}
	ctx.restore();
}
function drawQrBox(ctx, matrix, x, y, size) {
	const pad = Math.round(size * .085);
	ctx.save();
	ctx.shadowColor = "rgba(0,0,0,0.22)";
	ctx.shadowBlur = Math.round(size * .09);
	roundRectPath$2(ctx, x, y, size, size, Math.round(size * .08));
	ctx.fillStyle = "#FFFFFF";
	ctx.fill();
	ctx.restore();
	const cell = (size - pad * 2) / matrix.size;
	ctx.fillStyle = "#08246B";
	for (let r = 0; r < matrix.size; r += 1) for (let c = 0; c < matrix.size; c += 1) if (matrix.data[r * matrix.size + c]) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
}
function drawExplainerCaption(ctx, W, H, unit, localT, rawText) {
	const cue = getActiveCaptionCue(rawText, localT);
	if (!cue || !cue.text) return;
	ctx.save();
	const fontSize = Math.max(15, Math.round(unit * .027));
	ctx.font = `700 ${fontSize}px ${SANS$3}`;
	const maxW = Math.round(W * .84);
	const words = cue.text.split(/\s+/).filter(Boolean);
	const lines = [];
	let cur = "";
	for (const w of words) {
		const cand = cur ? `${cur} ${w}` : w;
		if (ctx.measureText(cand).width <= maxW) cur = cand;
		else {
			if (cur) lines.push(cur);
			cur = w;
		}
	}
	if (cur) lines.push(cur);
	const clipped = lines.slice(0, 2);
	const lineH = Math.round(fontSize * 1.32);
	const padX = Math.round(unit * .028);
	const padY = Math.round(unit * .016);
	const widest = clipped.reduce((m, l) => Math.max(m, ctx.measureText(l).width), 0);
	const boxW = Math.min(Math.round(W * .92), Math.round(widest + padX * 2));
	const boxH = clipped.length * lineH + padY * 2;
	const boxX = Math.round((W - boxW) / 2);
	const boxY = Math.round(H - H * .072 - boxH);
	roundRectPath$2(ctx, boxX, boxY, boxW, boxH, Math.round(unit * .018));
	ctx.fillStyle = "rgba(6, 12, 26, 0.88)";
	ctx.fill();
	ctx.strokeStyle = "rgba(255,255,255,0.16)";
	ctx.lineWidth = 1.2;
	ctx.stroke();
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	ctx.fillStyle = "#FFFFFF";
	clipped.forEach((ln, idx) => {
		ctx.fillText(ln, W / 2, boxY + padY + idx * lineH);
	});
	ctx.restore();
}
function drawHighEnergySpark(ctx, W, H, unit, localT, headline) {
	const lineGrow = easeOutExpo$1(clamp01$2(localT / .24));
	const floodT = easeInOutCubic$1(clamp01$2((localT - .28) / .2));
	const slamT = easeOutExpo$1(clamp01$2((localT - .45) / .26));
	const dotDetachT = easeOutBack$2(clamp01$2((localT - .72) / .24));
	drawGridStage(ctx, W, H, true, .09);
	if (floodT < 1) {
		const lineW = W * .76 * lineGrow;
		const lineH = lerp$2(Math.max(3, unit * .005), H, floodT);
		ctx.save();
		ctx.fillStyle = "#FF6A00";
		ctx.fillRect(W / 2 - lineW / 2, H / 2 - lineH / 2, lineW, lineH);
		if (floodT < .15) {
			ctx.textAlign = "center";
			ctx.textBaseline = "bottom";
			ctx.fillStyle = "rgba(255,255,255,0.82)";
			drawFittedText$1(ctx, `${APP_NAME.toUpperCase()} // v${APP_VERSION}`, W / 2, H / 2 - unit * .028, W * .8, 700, Math.round(unit * .022), MONO$3);
		}
		ctx.restore();
	}
	if (floodT > .15) {
		ctx.save();
		const bgGrad = ctx.createLinearGradient(0, 0, W, H);
		bgGrad.addColorStop(0, "#08246B");
		bgGrad.addColorStop(1, "#040E2A");
		ctx.globalAlpha = clamp01$2((floodT - .15) / .85);
		ctx.fillStyle = bgGrad;
		ctx.fillRect(0, 0, W, H);
		ctx.fillStyle = "rgba(255, 106, 0, 0.14)";
		ctx.beginPath();
		ctx.moveTo(0, H * .72);
		ctx.lineTo(W, H * .42);
		ctx.lineTo(W, H * .54);
		ctx.lineTo(0, H * .84);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	}
	if (slamT > .01) {
		ctx.save();
		const yShift = lerp$2(unit * .07, 0, slamT);
		ctx.globalAlpha = clamp01$2(slamT * 1.4);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFB37A";
		drawFittedText$1(ctx, `INTRODUCING — v${APP_VERSION}`, W / 2, H * .37 + yShift, W * .84, 700, Math.round(unit * .024), MONO$3);
		ctx.fillStyle = "#FFFFFF";
		drawFittedText$1(ctx, headline.trim() || "EVERY CALL. EVERY BIRR.", W / 2, H * .48 + yShift, W * .88, 900, Math.round(unit * .088), SANS$3);
		ctx.fillStyle = "#CBD5E1";
		drawFittedText$1(ctx, "Ethio Telecom · Safaricom · Ethiopian Calendar", W / 2, H * .57 + yShift, W * .84, 600, Math.round(unit * .03), SANS$3);
		const dotR = lerp$2(unit * .014, unit * .045, dotDetachT);
		const dotY = lerp$2(H * .64, H * .71, dotDetachT);
		ctx.beginPath();
		ctx.arc(W / 2, dotY, Math.max(4, dotR), 0, Math.PI * 2);
		ctx.fillStyle = "#FF6A00";
		ctx.fill();
		ctx.restore();
	}
}
function drawHighEnergyTriplet(ctx, W, H, unit, localT) {
	const beatIndex = localT < .33 ? 0 : localT < .66 ? 1 : 2;
	const punch = easeOutBack$2(clamp01$2((beatIndex === 0 ? localT / .33 : beatIndex === 1 ? (localT - .33) / .33 : (localT - .66) / .34) / .42));
	if (beatIndex === 0) {
		ctx.fillStyle = "#090D16";
		ctx.fillRect(0, 0, W, H);
		ctx.save();
		ctx.strokeStyle = "rgba(255, 106, 0, 0.18)";
		ctx.lineWidth = 2;
		ctx.font = `900 ${Math.round(unit * .14)}px ${SANS$3}`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		for (let row = -2; row <= 2; row += 1) {
			if (row === 0) continue;
			ctx.strokeText("TRACK EVERY CALL", W / 2, H / 2 + row * unit * .155);
		}
		ctx.translate(W / 2, H / 2);
		ctx.scale(lerp$2(1.18, 1, punch), lerp$2(1.18, 1, punch));
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, "TRACK EVERY CALL", 0, 0, W * .88, 900, Math.round(unit * .12), SANS$3);
		ctx.restore();
	} else if (beatIndex === 1) {
		ctx.fillStyle = "#08246B";
		ctx.fillRect(0, 0, W, H);
		const pad = Math.round(unit * .08);
		const arm = Math.round(unit * .06);
		ctx.save();
		ctx.strokeStyle = "#FFFFFF";
		ctx.lineWidth = Math.max(3, unit * .006);
		const corners = [
			[
				pad,
				pad,
				1,
				1
			],
			[
				W - pad,
				pad,
				-1,
				1
			],
			[
				pad,
				H - pad,
				1,
				-1
			],
			[
				W - pad,
				H - pad,
				-1,
				-1
			]
		];
		for (const [cx, cy, sx, sy] of corners) {
			ctx.beginPath();
			ctx.moveTo(cx + sx * arm, cy);
			ctx.lineTo(cx, cy);
			ctx.lineTo(cx, cy + sy * arm);
			ctx.stroke();
		}
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFB37A";
		drawFittedText$1(ctx, `${W} × ${H} · DUAL-SIM`, W / 2, pad + arm * .45, W * .65, 700, Math.round(unit * .021), MONO$3);
		ctx.translate(W / 2, H / 2);
		ctx.scale(lerp$2(.86, 1, punch), lerp$2(.86, 1, punch));
		ctx.fillStyle = "#FFFFFF";
		drawFittedText$1(ctx, "SAVE BIRR", 0, -unit * .02, W * .84, 900, Math.round(unit * .145), SANS$3);
		ctx.fillStyle = "#4FA3F7";
		drawFittedText$1(ctx, "Ethio Telecom & Safaricom", 0, unit * .095, W * .8, 700, Math.round(unit * .036), SANS$3);
		ctx.restore();
	} else {
		ctx.fillStyle = "#FFF7F0";
		ctx.fillRect(0, 0, W, H);
		ctx.save();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.translate(W / 2, H / 2);
		ctx.scale(lerp$2(.88, 1, punch), lerp$2(.88, 1, punch));
		ctx.fillStyle = "#08246B";
		drawFittedText$1(ctx, "100% LOCAL", 0, -unit * .02, W * .86, 900, Math.round(unit * .14), SANS$3);
		ctx.fillStyle = "#059669";
		drawFittedText$1(ctx, "PIN + Biometric Vault · Zero Cloud", 0, unit * .095, W * .82, 700, Math.round(unit * .032), SANS$3);
		ctx.restore();
	}
}
function drawHighEnergySignature(ctx, W, H, unit, localT) {
	drawGridStage(ctx, W, H, true, .06);
	ctx.save();
	const cols = 9;
	const rows = 7;
	const spacing = unit * .088;
	const startX = W / 2 - 8 * spacing / 2;
	const startY = H / 2 - 6 * spacing / 2;
	for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) {
		const dx = c - 4;
		const dy = r - 3;
		const dist = Math.hypot(dx, dy);
		const wave = Math.sin(localT * 8 - dist * .9) * .5 + .5;
		const s = unit * (.016 + wave * .022);
		const px = startX + c * spacing;
		const py = startY + r * spacing - wave * unit * .018;
		ctx.fillStyle = wave > .65 ? "rgba(255,106,0,0.28)" : "rgba(79,163,247,0.18)";
		roundRectPath$2(ctx, px - s / 2, py - s / 2, s, s, s * .25);
		ctx.fill();
	}
	ctx.restore();
	const cardW = Math.min(W * .84, unit * .78);
	const cardH = Math.round(unit * .44);
	const cardX = W / 2 - cardW / 2;
	const cardY = H / 2 - cardH / 2;
	const tilt = lerp$2(-.04, .015, easeOutCubic$2(localT));
	const toggleOn = localT > .34;
	const fillP = easeOutExpo$1(clamp01$2((localT - .38) / .36));
	const doneToast = localT > .74;
	ctx.save();
	ctx.translate(W / 2, H / 2);
	ctx.rotate(tilt);
	ctx.translate(-W / 2, -H / 2);
	for (let g = 2; g >= 1; g -= 1) {
		roundRectPath$2(ctx, cardX + g * 8, cardY + g * 12, cardW, cardH, unit * .036);
		ctx.fillStyle = g === 2 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.09)";
		ctx.fill();
	}
	roundRectPath$2(ctx, cardX, cardY, cardW, cardH, unit * .038);
	ctx.fillStyle = "#111827";
	ctx.fill();
	ctx.strokeStyle = toggleOn ? "#FF6A00" : "rgba(255,255,255,0.18)";
	ctx.lineWidth = 2;
	ctx.stroke();
	const pad = Math.round(cardW * .08);
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#94A3B8";
	drawFittedText$1(ctx, "DUAL-SIM BIRR TRACKER", cardX + pad, cardY + pad * .9, cardW * .65, 700, Math.round(unit * .02), MONO$3);
	const swW = Math.round(unit * .095);
	const swH = Math.round(unit * .05);
	const swX = cardX + cardW - pad - swW;
	const swY = cardY + pad * .9 - swH / 2;
	roundRectPath$2(ctx, swX, swY, swW, swH, swH / 2);
	ctx.fillStyle = toggleOn ? "#FF6A00" : "#334155";
	ctx.fill();
	const knobX = toggleOn ? swX + swW - swH / 2 : swX + swH / 2;
	ctx.beginPath();
	ctx.arc(knobX, swY + swH / 2, swH * .36, 0, Math.PI * 2);
	ctx.fillStyle = "#FFFFFF";
	ctx.fill();
	const etbVal = (fillP * 142.8).toFixed(2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText$1(ctx, `${etbVal} ETB tracked`, cardX + pad, cardY + cardH * .45, cardW - pad * 2, 900, Math.round(unit * .062), SANS$3);
	const barW = cardW - pad * 2;
	const barH = Math.round(unit * .026);
	const barY = cardY + cardH * .64;
	roundRectPath$2(ctx, cardX + pad, barY, barW, barH, barH / 2);
	ctx.fillStyle = "rgba(255,255,255,0.12)";
	ctx.fill();
	roundRectPath$2(ctx, cardX + pad, barY, Math.max(barH, barW * fillP), barH, barH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.fillStyle = doneToast ? "#10B981" : "#94A3B8";
	drawFittedText$1(ctx, doneToast ? "Done ✓  ETC + Safaricom synced" : "Calculating per-second & bundle rates...", cardX + pad, cardY + cardH * .83, cardW - pad * 2, 700, Math.round(unit * .025), SANS$3);
	ctx.restore();
}
function drawExplainerOutro(ctx, W, H, unit, localT, isBright, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel) {
	drawGridStage(ctx, W, H, !isBright, .06);
	const pop = easeOutBack$2(clamp01$2(localT / .35));
	const reveal = easeOutCubic$2(clamp01$2((localT - .18) / .3));
	const hasQr = Boolean(showEndCardQr && qrMatrix && qrMatrix.size > 0);
	const logoSize = Math.round(lerp$2(unit * .24, unit * .16, pop));
	const logoY = Math.round(H * (hasQr ? .24 : .34));
	if (localT < .55) {
		ctx.save();
		ctx.strokeStyle = `rgba(255,106,0,${(1 - localT / .55) * .65})`;
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.arc(W / 2, logoY, logoSize * (.55 + localT * 1.4), 0, Math.PI * 2);
		ctx.stroke();
		ctx.restore();
	}
	ctx.save();
	roundRectPath$2(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * .26));
	ctx.fillStyle = "#08246B";
	ctx.fill();
	if (logoImage) {
		ctx.save();
		roundRectPath$2(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * .26));
		ctx.clip();
		ctx.drawImage(logoImage, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize);
		ctx.restore();
	} else {
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText$1(ctx, "CA", W / 2, logoY, logoSize * .68, 800, Math.round(logoSize * .42), SANS$3);
	}
	ctx.restore();
	ctx.save();
	ctx.globalAlpha = reveal;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText$1(ctx, APP_NAME, W / 2, logoY + logoSize * .82, W * .86, 800, Math.round(unit * .056), SANS$3);
	ctx.fillStyle = "#FF6A00";
	drawFittedText$1(ctx, `v${APP_VERSION} · 100% PRIVATE ON-DEVICE`, W / 2, logoY + logoSize * .82 + unit * .055, W * .84, 700, Math.round(unit * .022), MONO$3);
	let ctaY = logoY + logoSize * .82 + unit * .145;
	if (hasQr && qrMatrix) {
		const qrBox = Math.round(Math.min(unit * .28, H * .2));
		const qx = Math.round(W / 2 - qrBox / 2);
		const qy = Math.round(logoY + logoSize * .82 + unit * .095);
		drawQrBox(ctx, qrMatrix, qx, qy, qrBox);
		ctaY = qy + qrBox + unit * .065;
	}
	const pillW = Math.min(W * .78, unit * .66);
	const pillH = Math.round(unit * .084);
	roundRectPath$2(ctx, W / 2 - pillW / 2, ctaY - pillH / 2, pillW, pillH, pillH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.fillStyle = "#FFFFFF";
	drawFittedText$1(ctx, ctaText.trim() || `Download v1.0.9 on Telegram`, W / 2, ctaY, pillW * .86, 800, Math.round(unit * .028), SANS$3);
	ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
	drawFittedText$1(ctx, qrLabel || socialHandle || "t.me/callanalyzer_eth", W / 2, ctaY + pillH * .85, W * .84, 700, Math.round(unit * .022), MONO$3);
	ctx.restore();
}
function drawOneTakeJourney(ctx, W, H, unit, sceneId, localT, isBright, headline, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel) {
	drawGridStage(ctx, W, H, !isBright, .07);
	if (sceneId === "exp_eng_pullback") {
		const zoomOutT = easeInOutCubic$1(clamp01$2(localT / .45));
		const endReveal = easeOutCubic$2(clamp01$2((localT - .35) / .35));
		if (zoomOutT < .92) {
			ctx.save();
			ctx.globalAlpha = 1 - zoomOutT;
			ctx.translate(W / 2, H / 2);
			const sc = lerp$2(1, .36, zoomOutT);
			ctx.scale(sc, sc);
			ctx.translate(-W / 2, -H / 2);
			ctx.strokeStyle = "#FF6A00";
			ctx.lineWidth = 6;
			ctx.setLineDash([12, 10]);
			ctx.beginPath();
			ctx.moveTo(W * .16, H * .32);
			ctx.bezierCurveTo(W * .45, H * .25, W * .55, H * .65, W * .84, H * .48);
			ctx.stroke();
			ctx.setLineDash([]);
			[
				{
					x: W * .22,
					y: H * .32,
					label: "1. Call Log"
				},
				{
					x: W * .5,
					y: H * .5,
					label: "2. ETB Tariff"
				},
				{
					x: W * .78,
					y: H * .48,
					label: "3. Holiday Wish"
				}
			].forEach((st) => {
				roundRectPath$2(ctx, st.x - unit * .16, st.y - unit * .09, unit * .32, unit * .18, 22);
				ctx.fillStyle = isBright ? "#FFFFFF" : "#161D2F";
				ctx.fill();
				ctx.strokeStyle = "#FF6A00";
				ctx.lineWidth = 3;
				ctx.stroke();
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
				drawFittedText$1(ctx, st.label, st.x, st.y, unit * .28, 800, Math.round(unit * .036), SANS$3);
			});
			ctx.restore();
		}
		if (endReveal > .01) {
			ctx.save();
			ctx.globalAlpha = endReveal;
			drawExplainerOutro(ctx, W, H, unit, clamp01$2((localT - .25) / .75), isBright, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
			ctx.restore();
		}
		return;
	}
	const cardW = Math.min(W * .86, unit * .82);
	const cardH = Math.round(unit * .46);
	const cardX = Math.round((W - cardW) / 2);
	const cardY = Math.round(H * .34);
	ctx.save();
	ctx.strokeStyle = isBright ? "rgba(8,36,107,0.18)" : "rgba(255,255,255,0.16)";
	ctx.lineWidth = 4;
	ctx.setLineDash([10, 8]);
	ctx.beginPath();
	ctx.moveTo(0, cardY + cardH * .5);
	ctx.lineTo(W, cardY + cardH * .5);
	ctx.stroke();
	ctx.restore();
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText$1(ctx, headline.trim() || "FROM RING TO CLEAR INSIGHT", W / 2, cardY - unit * .11, W * .86, 700, Math.round(unit * .025), MONO$3);
	ctx.restore();
	roundRectPath$2(ctx, cardX, cardY, cardW, cardH, unit * .042);
	ctx.fillStyle = isBright ? "#FFFFFF" : "#131B2E";
	ctx.fill();
	ctx.strokeStyle = isBright ? "#DDE4EA" : "rgba(255,255,255,0.14)";
	ctx.lineWidth = 2;
	ctx.stroke();
	const orbP = easeInOutCubic$1(localT);
	const orbX = lerp$2(cardX + cardW * .14, cardX + cardW * .86, orbP);
	const bounce = Math.abs(Math.sin(localT * Math.PI * 2)) * unit * .032;
	const orbY = cardY + cardH * .72 - bounce;
	const pad = Math.round(cardW * .08);
	ctx.save();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	if (sceneId === "exp_eng_station_log") {
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, "STATION 01 · INCOMING CALL LOG", cardX + pad, cardY + pad * .85, cardW - pad * 2, 700, Math.round(unit * .022), MONO$3);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, "Ma Bro · SIM1 (Ethio Telecom)", cardX + pad, cardY + cardH * .36, cardW - pad * 2, 800, Math.round(unit * .042), SANS$3);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText$1(ctx, "Incoming · 4m 18s · Tagged Family", cardX + pad, cardY + cardH * .51, cardW - pad * 2, 600, Math.round(unit * .028), SANS$3);
	} else if (sceneId === "exp_eng_station_birr") {
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, "STATION 02 · DUAL-SIM ETB SLIDER", cardX + pad, cardY + pad * .85, cardW - pad * 2, 700, Math.round(unit * .022), MONO$3);
		const liveBirr = (orbP * 42.5).toFixed(2);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, `${liveBirr} ETB · Today's Airtime`, cardX + pad, cardY + cardH * .36, cardW - pad * 2, 900, Math.round(unit * .048), SANS$3);
		ctx.fillStyle = "#10B981";
		drawFittedText$1(ctx, "ETC 28.00 ETB  |  Safaricom 14.50 ETB", cardX + pad, cardY + cardH * .52, cardW - pad * 2, 700, Math.round(unit * .026), MONO$3);
	} else {
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, "STATION 03 · ETHIOPIAN HOLIDAY WISH", cardX + pad, cardY + pad * .85, cardW - pad * 2, 700, Math.round(unit * .022), MONO$3);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, "Tahsas 29 · Melkam Genna!", cardX + pad, cardY + cardH * .36, cardW - pad * 2, 800, Math.round(unit * .045), SANS$3);
		ctx.fillStyle = orbP > .65 ? "#10B981" : isBright ? "#4B5563" : "#94A3B8";
		drawFittedText$1(ctx, orbP > .65 ? "Wish sent via Telegram ✓" : "Preparing Amharic greeting card...", cardX + pad, cardY + cardH * .52, cardW - pad * 2, 700, Math.round(unit * .027), SANS$3);
	}
	const trackX = cardX + pad;
	const trackW = cardW - pad * 2;
	const trackY = cardY + cardH * .72;
	roundRectPath$2(ctx, trackX, trackY - 6, trackW, 12, 6);
	ctx.fillStyle = isBright ? "#EEF2F6" : "rgba(255,255,255,0.12)";
	ctx.fill();
	roundRectPath$2(ctx, trackX, trackY - 6, Math.max(12, orbX - trackX), 12, 6);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	const orbR = Math.round(unit * .032);
	ctx.shadowColor = "rgba(255,106,0,0.55)";
	ctx.shadowBlur = Math.round(unit * .035);
	ctx.beginPath();
	ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = "#FFFFFF";
	ctx.lineWidth = 3;
	ctx.stroke();
	ctx.restore();
}
function drawDefaultDemo(ctx, W, H, unit, sceneId, localT, isBright, headline, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel) {
	if (sceneId === "exp_def_close") {
		drawExplainerOutro(ctx, W, H, unit, localT, isBright, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
		return;
	}
	drawGridStage(ctx, W, H, !isBright, .05);
	if (sceneId === "exp_def_hook") {
		const pushScale = lerp$2(.94, 1.04, easeInOutCubic$1(localT));
		ctx.save();
		ctx.translate(W / 2, H / 2);
		ctx.scale(pushScale, pushScale);
		ctx.translate(-W / 2, -H / 2);
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, `${APP_NAME.toUpperCase()} · v${APP_VERSION}`, W / 2, H * .36, W * .84, 700, Math.round(unit * .024), MONO$3);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, headline.trim() || "Every Ethiopian call, decoded.", W / 2, H * .47, W * .86, 800, Math.round(unit * .068), SANS$3);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText$1(ctx, "Dual-SIM tariffs, Ethiopian calendar & local lock — zero clutter.", W / 2, H * .57, W * .82, 600, Math.round(unit * .028), SANS$3);
		ctx.restore();
		return;
	}
	const cardW = Math.min(W * .88, unit * .86);
	const cardH = Math.round(unit * .52);
	const cardX = Math.round((W - cardW) / 2);
	const cardY = Math.round(H * .28);
	const pad = Math.round(cardW * .07);
	ctx.save();
	const glideScale = lerp$2(.97, 1.02, easeOutCubic$2(localT));
	ctx.translate(W / 2, H / 2);
	ctx.scale(glideScale, glideScale);
	ctx.translate(-W / 2, -H / 2);
	roundRectPath$2(ctx, cardX, cardY, cardW, cardH, unit * .042);
	ctx.fillStyle = isBright ? "#FFFFFF" : "#131B2E";
	ctx.fill();
	ctx.strokeStyle = isBright ? "#DDE4EA" : "rgba(255,255,255,0.16)";
	ctx.lineWidth = 2;
	ctx.stroke();
	if (sceneId === "exp_def_typing_search") {
		const queryTarget = "Selam";
		const typedCount = Math.min(5, Math.floor(clamp01$2((localT - .14) / .42) * 6));
		const typedText = queryTarget.slice(0, typedCount);
		const sH = Math.round(unit * .088);
		roundRectPath$2(ctx, cardX + pad, cardY + pad, cardW - pad * 2, sH, unit * .022);
		ctx.fillStyle = isBright ? "#EEF2F6" : "#0B101B";
		ctx.fill();
		ctx.strokeStyle = "#FF6A00";
		ctx.lineWidth = 1.8;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, `🔍  ${typedText}${Math.floor(localT * 10) % 2 === 0 ? "|" : ""}`, cardX + pad + unit * .025, cardY + pad + sH / 2, cardW - pad * 2.5, 700, Math.round(unit * .032), SANS$3);
		const resultsReveal = easeOutCubic$2(clamp01$2((localT - .45) / .35));
		[{
			name: "Selamawit T.",
			sub: "SIM1 ETC · 42m talk time · 63.00 ETB"
		}, {
			name: "Selam Tech Hub",
			sub: "SIM2 Safaricom · 14m · Today 10:15 AM"
		}].forEach((row, idx) => {
			const ry = cardY + pad + sH + unit * .04 + idx * unit * .125;
			ctx.save();
			ctx.globalAlpha = resultsReveal;
			roundRectPath$2(ctx, cardX + pad, ry, cardW - pad * 2, unit * .105, unit * .022);
			ctx.fillStyle = isBright ? "#F8FAFC" : "rgba(255,255,255,0.06)";
			ctx.fill();
			ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
			drawFittedText$1(ctx, row.name, cardX + pad * 1.4, ry + unit * .036, cardW - pad * 3, 800, Math.round(unit * .031), SANS$3);
			ctx.fillStyle = "#FF6A00";
			drawFittedText$1(ctx, row.sub, cardX + pad * 1.4, ry + unit * .072, cardW - pad * 3, 600, Math.round(unit * .022), MONO$3);
			ctx.restore();
		});
	} else {
		const locked = localT > .48;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FF6A00";
		drawFittedText$1(ctx, "UP-CLOSE · CALLBACK & ETHIOPIAN CALENDAR", cardX + pad, cardY + pad * .9, cardW - pad * 2, 700, Math.round(unit * .021), MONO$3);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText$1(ctx, "Tahsas 29 · Genna Holiday", cardX + pad, cardY + cardH * .34, cardW - pad * 2, 800, Math.round(unit * .045), SANS$3);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText$1(ctx, "8:00 AM Birthday & Holiday Morning Alert", cardX + pad, cardY + cardH * .48, cardW - pad * 2, 600, Math.round(unit * .026), SANS$3);
		const btnW = cardW - pad * 2;
		const btnH = Math.round(unit * .095);
		const btnY = cardY + cardH * .66;
		roundRectPath$2(ctx, cardX + pad, btnY, btnW, btnH, unit * .024);
		ctx.fillStyle = locked ? "#10B981" : "#FF6A00";
		ctx.fill();
		ctx.textAlign = "center";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText$1(ctx, locked ? "Reminder Scheduled & Ready ✓" : "Schedule Callback & Send Wish", W / 2, btnY + btnH / 2, btnW * .88, 800, Math.round(unit * .03), SANS$3);
	}
	ctx.restore();
}
function renderExplainerFrame(params) {
	const { ctx, width: W, height: H, tSec, totalDurationSec, sceneId, sceneIndex, sceneCount, localT, isBrightPalette, headline, ctaText, socialHandle, logoImage, captionMode = "off", captionText = "", showEndCardQr = false, qrMatrix = null, qrLabel = "" } = params;
	const unit = Math.min(W, H);
	const enter = sceneIndex === 0 && localT < .005 ? 1 : easeOutCubic$2(clamp01$2(localT / .1));
	const exit = 1 - easeOutCubic$2(clamp01$2((localT - .94) / .06));
	const alpha = sceneIndex === sceneCount - 1 ? enter : enter * exit;
	ctx.save();
	switch (sceneId) {
		case "exp_he_spark":
			drawHighEnergySpark(ctx, W, H, unit, localT, headline);
			break;
		case "exp_he_triplet":
			drawHighEnergyTriplet(ctx, W, H, unit, localT);
			break;
		case "exp_he_signature":
			drawHighEnergySignature(ctx, W, H, unit, localT);
			break;
		case "exp_he_outro":
			drawExplainerOutro(ctx, W, H, unit, localT, isBrightPalette, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
			break;
		case "exp_eng_station_log":
		case "exp_eng_station_birr":
		case "exp_eng_station_wish":
		case "exp_eng_pullback":
			drawOneTakeJourney(ctx, W, H, unit, sceneId, localT, isBrightPalette, headline, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
			break;
		case "exp_def_hook":
		case "exp_def_typing_search":
		case "exp_def_schedule_wish":
		case "exp_def_close": drawDefaultDemo(ctx, W, H, unit, sceneId, localT, isBrightPalette, headline, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
	}
	if (alpha < .995) {
		ctx.fillStyle = isBrightPalette ? `rgba(238,242,248,${(1 - alpha).toFixed(3)})` : `rgba(7,11,20,${(1 - alpha).toFixed(3)})`;
		ctx.fillRect(0, 0, W, H);
	}
	ctx.restore();
	const padX = Math.round(W * .055);
	const topY = Math.round(H * .036);
	const meta = PROMO_EXPLAINER_SCENE_CATALOG[sceneId];
	ctx.save();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText$1(ctx, `${String(sceneIndex + 1).padStart(2, "0")} · ${meta.styleTag}`, padX, topY + unit * .022, W * .56, 700, Math.round(unit * .02), MONO$3);
	const barW = Math.round(W * .24);
	const barH = Math.max(5, Math.round(unit * .007));
	const barX = W - padX - barW;
	const barY = topY + Math.round(unit * .022);
	roundRectPath$2(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
	ctx.fillStyle = isBrightPalette ? "rgba(8,36,107,0.14)" : "rgba(255,255,255,0.18)";
	ctx.fill();
	const prog = clamp01$2(tSec % Math.max(.1, totalDurationSec) / Math.max(.1, totalDurationSec));
	roundRectPath$2(ctx, barX, barY - barH / 2, Math.max(barH, barW * prog), barH, barH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.restore();
	if (captionMode !== "off" && captionText.trim()) drawExplainerCaption(ctx, W, H, unit, localT, captionText);
}
// src/lib/promoShotCraftRenderer.ts
var PROMO_SHOTCRAFT_SCENE_CATALOG = {
	shotcraft_spotlight: {
		id: "shotcraft_spotlight",
		shortTitle: "Spotlight Open",
		recipeName: "spotlight-hero-card",
		durationSec: 4,
		summary: "Theater spotlight reveal on the 8:00 AM Morning Call Recap card + 1.1s breathing hold"
	},
	shotcraft_deck_deal: {
		id: "shotcraft_deck_deal",
		shortTitle: "Deck Deal Fly-In",
		recipeName: "deck-deal-flyin",
		durationSec: 4.5,
		summary: "Anticipation pull-back + hard-accelerating 6-card deal with parabolic arc & overshoot settle"
	},
	shotcraft_gauge_etb: {
		id: "shotcraft_gauge_etb",
		shortTitle: "ETB Telemetry Gauge",
		recipeName: "gauge-readout-moves",
		durationSec: 3.8,
		summary: "Precision Dual-SIM ETC & Safaricom ETB spend arc sweep with live tabular readout"
	},
	shotcraft_crash_holiday: {
		id: "shotcraft_crash_holiday",
		shortTitle: "Holiday Crash Zoom",
		recipeName: "crash-zoom-punch",
		durationSec: 3.7,
		summary: "Single-slam camera punch into Ethiopian Holiday Pop Wishes & 1-tap Amharic share"
	},
	shotcraft_wordmark_outro: {
		id: "shotcraft_wordmark_outro",
		shortTitle: "Wordmark Lockup",
		recipeName: "logo-shrink-wordmark-lockup",
		durationSec: 4,
		summary: "Logo shrink lockup with horizon glow, Telegram QR & 1.4s final breathing hold"
	},
	shotcraft_bill_slider: {
		id: "shotcraft_bill_slider",
		shortTitle: "Before/After ETB Wipe",
		recipeName: "before-after-slider-scrub",
		durationSec: 4,
		summary: "Horizontal divider scrub comparing airtime guesswork vs clear per-second Birr control"
	},
	shotcraft_dual_sim_orbit: {
		id: "shotcraft_dual_sim_orbit",
		shortTitle: "Dual-SIM 3D Split",
		recipeName: "carousel-3d",
		durationSec: 4,
		summary: "Depth-layered Ethio Telecom & Safaricom carrier cards + 1-tap USSD shortcuts (*804#/*704#)"
	},
	shotcraft_calendar_crane: {
		id: "shotcraft_calendar_crane",
		shortTitle: "13-Month Crane Rise",
		recipeName: "crane-rise-reveal",
		durationSec: 4,
		summary: "Smooth vertical crane reveal across the 13-month Ethiopian Calendar & holiday markers"
	},
	shotcraft_emergency_radar: {
		id: "shotcraft_emergency_radar",
		shortTitle: "991/907 Neon Trace",
		recipeName: "neon-frame-forerun",
		durationSec: 4,
		summary: "High-contrast frame trace unveiling offline Ethiopian emergency hotlines (991, 907, 939, 997)"
	},
	shotcraft_quiet_stack: {
		id: "shotcraft_quiet_stack",
		shortTitle: "Quiet Contacts Stack",
		recipeName: "card-stack",
		durationSec: 4,
		summary: "Priority card stack peeling missed callbacks & 45-day quiet-contact reconnect reminders"
	},
	shotcraft_top_callers: {
		id: "shotcraft_top_callers",
		shortTitle: "Top Callers Cascade",
		recipeName: "list-reveal",
		durationSec: 4,
		summary: "Staggered talk-time bar reveal showing top contacts & active 14-day calling streak"
	},
	shotcraft_privacy_vault: {
		id: "shotcraft_privacy_vault",
		shortTitle: "100% Local Vault Mask",
		recipeName: "text-as-mask",
		durationSec: 4,
		summary: "Architectural typographic mask opening into biometric PIN lock & zero-cloud local storage"
	},
	shotcraft_update_hero: {
		id: "shotcraft_update_hero",
		shortTitle: `v${APP_VERSION} Release Hero`,
		recipeName: "kinetic-badge-burst",
		durationSec: 4,
		summary: `Kinetic v${APP_VERSION} badge pop introducing Guided Profile, Auto App Lock & clean Saved Contacts`
	},
	shotcraft_update_speed: {
		id: "shotcraft_update_speed",
		shortTitle: "Instant Profile & Local Sync",
		recipeName: "split-speed-wipe",
		durationSec: 4,
		summary: "Instant local-first profile & avatar saving with seamless background cloud sync"
	},
	shotcraft_update_ui: {
		id: "shotcraft_update_ui",
		shortTitle: "Contacts, Auto Lock & Defaults",
		recipeName: "staggered-feature-cards",
		durationSec: 4,
		summary: "Staggered release cards highlighting Compact/Labeled contacts, Auto 5-min lock & Outfit defaults"
	}
};
var PROMO_SHOTCRAFT_PACKS = [
	{
		id: "launchHero",
		title: "01. Launch Hero Reel",
		shortLabel: "Launch Hero",
		tagline: "Flagship 20s cinema promo: 8 AM Morning Recap, 6-Card Deck Deal, ETB Gauge, Holiday Pop & QR.",
		defaultHeadline: "Every Ethiopian call. Mastered.",
		scenes: [
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_spotlight,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_deck_deal,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_gauge_etb,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_crash_holiday,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro
		]
	},
	{
		id: "moneySaver",
		title: "02. Dual-SIM & ETB Money Saver",
		shortLabel: "ETB Money Saver",
		tagline: "Stop airtime guesswork: Before/After wipe, ETC vs Safaricom 3D split, live ETB gauge & USSD.",
		defaultHeadline: "Know where every Birr goes.",
		scenes: [
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_bill_slider,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_dual_sim_orbit,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_gauge_etb,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro
		]
	},
	{
		id: "holidaysSafety",
		title: "03. Calendar, Holidays & 991 Safety",
		shortLabel: "Holidays & 991",
		tagline: "13-Month Ethiopian Calendar crane reveal, Melkam Beal pop wishes & offline 991/907 hotlines.",
		defaultHeadline: "Built for Ethiopian days & safety.",
		scenes: [
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_calendar_crane,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_crash_holiday,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_emergency_radar,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro
		]
	},
	{
		id: "relationshipsPrivacy",
		title: "04. Call Ties & 100% Local Privacy",
		shortLabel: "Ties & Privacy",
		tagline: "Reconnect with quiet contacts, inspect top callers & lock your history 100% on-device.",
		defaultHeadline: "Closer ties. Total privacy.",
		scenes: [
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_quiet_stack,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_top_callers,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_privacy_vault,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro
		]
	},
	{
		id: "newVersionUpdate",
		title: `05. New Update v${APP_VERSION} Drop`,
		shortLabel: `v${APP_VERSION} Update`,
		tagline: `Present v${APP_VERSION} upgrades: Guided Profile & instant save, Compact/Labeled Contacts, Auto 5-min lock & Large Outfit defaults.`,
		defaultHeadline: `v${APP_VERSION} is here. Faster. Cleaner.`,
		scenes: [
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_hero,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_speed,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_ui,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_privacy_vault,
			PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro
		]
	}
];
PROMO_SHOTCRAFT_PACKS[0].scenes;
var SHOTCRAFT_DEFAULT_HEADLINE = PROMO_SHOTCRAFT_PACKS[0].defaultHeadline;
function getPromoShotCraftPackById(id) {
	return PROMO_SHOTCRAFT_PACKS.find((p) => p.id === id) ?? PROMO_SHOTCRAFT_PACKS[0];
}
var AMHARIC_SHOTCRAFT_SCENE_LINES = {
	shotcraft_spotlight: "በየጠዋቱ ሁለት ሰዓት፣ የትናንት የጥሪ ማጠቃለያዎን በሰከንዶች ይመልከቱ።",
	shotcraft_deck_deal: "ኢትዮ ቴሌኮም እና ሳፋሪኮም፣ የብር ወጪ፣ የበዓል ምኞት እና ፒን ቆልፍ በአንድ አፕ!",
	shotcraft_gauge_etb: "የሁለቱንም ሲም የብር ወጪ እና ወርሃዊ በጀትዎን በግልጽ ይቆጣጠሩ።",
	shotcraft_crash_holiday: "በእያንዳንዱ የኢትዮጵያ በዓል፣ መልካም ምኞት በአንድ ንክኪ ለወዳጆችዎ ይላኩ።",
	shotcraft_wordmark_outro: "ኮል አናላይዘር ኢትዮጵያ — መቶ በመቶ በስልክዎ ላይ። ዛሬውኑ ይጫኑት!",
	shotcraft_bill_slider: "የካርድ ወጪዎ የት እንደገባ አይገምቱ — በሰከንድ እና በደቂቃ ትክክለኛውን ብር ይወቁ!",
	shotcraft_dual_sim_orbit: "ሲም አንድ ኢትዮ ቴሌኮም እና ሲም ሁለት ሳፋሪኮምን ከዩ ኤስ ኤስ ዲ ጋር በአንድ ቦታ ያስተዳድሩ።",
	shotcraft_calendar_crane: "ባለ አስራ ሶስት ወር የኢትዮጵያ ካላንደር ከነበዓላቱ ከጥሪ ታሪክዎ ጎን ይመልከቱ።",
	shotcraft_emergency_radar: "ያለ ኢንተርኔት ዘጠኝ መቶ ዘጠና አንድ ፖሊስ እና ዘጠኝ መቶ ሰባት አምቡላንስ በአንድ ንክኪ ይደውሉ!",
	shotcraft_quiet_stack: "ያመለጡ ጥሪዎችን እና ረጅም ጊዜ ያላገኟቸውን ወዳጆች እንዳይረሱ ወዲያው ያስታውስዎታል።",
	shotcraft_top_callers: "በብዛት የሚያናግሯቸውን ሰዎች እና የጥሪ ልምድዎን በግልጽ ደረጃ ይመልከቱ።",
	shotcraft_privacy_vault: "የጥሪ ታሪክዎ መቶ በመቶ በስልክዎ ላይ ብቻ በፒን እና በጣት አሻራ ተጠብቆ ይቀመጣል።",
	shotcraft_update_hero: "አዲሱ ቨርዥን ደርሷል — ፈጣን ፕሮፋይል፣ ንጹሕ እውቂያዎች እና ራስ-ሰር የአምስት ደቂቃ መቆለፊያ።",
	shotcraft_update_speed: "ስምዎን፣ ስልክዎን፣ ባዮ እና አቫታር በቅጽበት ያስቀምጡ — ያለ ኢንተርኔትም በፍጥነት ይሰራል።",
	shotcraft_update_ui: "በSaved Contacts ላይ Wish፣ Schedule እና Details ከፊት፤ Compact ወይም Labeled መልክ በራስዎ ይምረጡ።"
};
var ENGLISH_SHOTCRAFT_SCENE_LINES = {
	shotcraft_spotlight: "Wake up at 8 AM to a private, 3-second recap of yesterday’s calls and Birr spent.",
	shotcraft_deck_deal: "Dual-SIM Ethio Telecom and Safaricom, voice bundles, holiday wishes, and PIN lock in one app.",
	shotcraft_gauge_etb: "Watch every Birr across both SIMs with live tariff tracking and monthly budget clarity.",
	shotcraft_crash_holiday: "Celebrate every Ethiopian holiday with 1-tap Amharic and English greetings.",
	shotcraft_wordmark_outro: "Call Analyzer Ethiopia — 100% private on your phone. Download now on Telegram.",
	shotcraft_bill_slider: "Stop guessing where your airtime went — see exact per-second Birr spend across every call.",
	shotcraft_dual_sim_orbit: "Compare Ethio Telecom SIM 1 and Safaricom SIM 2 side by side with 1-tap USSD codes.",
	shotcraft_calendar_crane: "Navigate all 13 Ethiopian months and national holidays right beside your daily call log.",
	shotcraft_emergency_radar: "Dial 991 Police, 907 Ambulance, or 939 Fire in one tap — even completely offline.",
	shotcraft_quiet_stack: "Clear missed callbacks fast and get gentle nudges to reconnect with quiet friends.",
	shotcraft_top_callers: "Discover your top callers, talk-time leaders, and keep your calling streak alive.",
	shotcraft_privacy_vault: "Zero cloud call uploads — protected strictly on your phone with 4-digit PIN and biometrics.",
	shotcraft_update_hero: `Version ${APP_VERSION} is out now — guided profile setup, cleaner contacts, and automatic 5-minute app lock.`,
	shotcraft_update_speed: "Save your username, phone, bio, and avatar instantaneously on-device with quiet background sync.",
	shotcraft_update_ui: "Front-row Wish, Schedule, and Details in Compact or Labeled contacts, plus Large Outfit defaults and 1-tap Dial."
};
var SHOTCRAFT_SET = new Set(Object.keys(PROMO_SHOTCRAFT_SCENE_CATALOG));
function isPromoShotCraftSceneId(id) {
	return SHOTCRAFT_SET.has(id);
}
/**
* Computes ShotCraft's hard-accelerating card deal cue progress (0..1)
* derived from references/shots/ui-entrance/deck-deal-flyin.md:
* cue(k) = start + 4k - 0.0792 * k * (k - 1) normalized cleanly across N cards.
*/
function computeDeckDealCueNormalized(index, count) {
	if (count <= 1) return 0;
	const raw = (k) => 4 * k - .0792 * k * (k - 1);
	const maxVal = Math.max(.001, raw(count - 1));
	return Math.max(0, Math.min(1, raw(index) / maxVal));
}
var SANS$2 = "\"Plus Jakarta Sans\", \"Noto Sans Ethiopic\", system-ui, -apple-system, sans-serif";
var MONO$2 = "\"JetBrains Mono\", ui-monospace, monospace";
function clamp01$1(v) {
	return Math.max(0, Math.min(1, v));
}
function easeOutCubic$1(t) {
	const x = clamp01$1(t);
	return 1 - Math.pow(1 - x, 3);
}
function easeOutExpo(t) {
	const x = clamp01$1(t);
	return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}
function easeOutBack$1(t, overshoot = 1.45) {
	const x = clamp01$1(t);
	return 1 + (overshoot + 1) * Math.pow(x - 1, 3) + overshoot * Math.pow(x - 1, 2);
}
function lerp$1(a, b, t) {
	return a + (b - a) * t;
}
function roundRectPath$1(ctx, x, y, w, h, r) {
	const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2));
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function drawFittedText(ctx, text, x, y, maxW, weight, maxSize, family = SANS$2) {
	let size = maxSize;
	const minSize = Math.max(11, Math.round(maxSize * .56));
	ctx.font = `${weight} ${size}px ${family}`;
	while (size > minSize && ctx.measureText(text).width > maxW) {
		size -= 1;
		ctx.font = `${weight} ${size}px ${family}`;
	}
	ctx.fillText(text, x, y);
}
function drawBrushedGraphiteStage(ctx, W, H, isBright, spotX, spotY, spotRadius, spotIntensity, tintHex) {
	const bg = ctx.createLinearGradient(0, 0, W * .35, H);
	if (isBright) {
		bg.addColorStop(0, "#EEF2F8");
		bg.addColorStop(1, "#DFE7F2");
	} else {
		bg.addColorStop(0, "#070B14");
		bg.addColorStop(.55, "#0B1224");
		bg.addColorStop(1, "#060911");
	}
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, W, H);
	ctx.save();
	ctx.strokeStyle = isBright ? "rgba(8,36,107,0.03)" : "rgba(255,255,255,0.025)";
	ctx.lineWidth = 1;
	const step = Math.max(18, Math.round(Math.min(W, H) * .045));
	for (let y = step; y < H; y += step) {
		ctx.beginPath();
		ctx.moveTo(0, y);
		ctx.lineTo(W, y);
		ctx.stroke();
	}
	ctx.restore();
	const cone = ctx.createRadialGradient(spotX, spotY, 8, spotX, spotY, Math.max(40, spotRadius));
	const rgb = tintHex === "emerald" ? "16, 185, 129" : tintHex === "red" ? "239, 68, 68" : "255, 134, 52";
	if (isBright) {
		cone.addColorStop(0, `rgba(${rgb}, ${(.16 * spotIntensity).toFixed(3)})`);
		cone.addColorStop(.45, `rgba(8, 36, 107, ${(.08 * spotIntensity).toFixed(3)})`);
		cone.addColorStop(1, "rgba(8, 36, 107, 0)");
	} else {
		cone.addColorStop(0, `rgba(${rgb}, ${(.28 * spotIntensity).toFixed(3)})`);
		cone.addColorStop(.38, `rgba(24, 68, 178, ${(.22 * spotIntensity).toFixed(3)})`);
		cone.addColorStop(1, "rgba(7, 11, 20, 0)");
	}
	ctx.fillStyle = cone;
	ctx.fillRect(0, 0, W, H);
}
function drawRecipeTag(ctx, x, y, unit, recipeLabel, indexLabel, isBright) {
	const pillH = Math.round(unit * .044);
	const label = `${indexLabel} · ${recipeLabel.toUpperCase()}`;
	ctx.save();
	ctx.font = `700 ${Math.round(unit * .019)}px ${MONO$2}`;
	roundRectPath$1(ctx, x, y, ctx.measureText(label).width + Math.round(unit * .048), pillH, pillH / 2);
	ctx.fillStyle = isBright ? "rgba(8,36,107,0.08)" : "rgba(255,255,255,0.08)";
	ctx.fill();
	ctx.strokeStyle = isBright ? "rgba(8,36,107,0.16)" : "rgba(255,255,255,0.16)";
	ctx.lineWidth = 1.25;
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(x + Math.round(unit * .022), y + pillH / 2, Math.max(3, unit * .0055), 0, Math.PI * 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#E2E8F0";
	ctx.fillText(label, x + Math.round(unit * .036), y + pillH / 2 + .5);
	ctx.restore();
}
function drawCaptionOverlay(ctx, W, H, unit, localT, captionText, isBright) {
	const cue = getActiveCaptionCue(captionText, localT);
	if (!cue || !cue.text) return;
	const padX = Math.round(W * .07);
	const boxW = Math.min(W - padX * 2, Math.round(unit * .92));
	const boxH = Math.round(unit * .086);
	const boxX = Math.round((W - boxW) / 2);
	const boxY = Math.round(H - Math.max(unit * .135, H * .078));
	ctx.save();
	roundRectPath$1(ctx, boxX, boxY, boxW, boxH, Math.round(unit * .02));
	ctx.fillStyle = isBright ? "rgba(8, 22, 61, 0.88)" : "rgba(10, 14, 24, 0.86)";
	ctx.fill();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
	ctx.lineWidth = 1.2;
	ctx.stroke();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, cue.text, W / 2, boxY + boxH / 2, boxW - Math.round(unit * .06), 700, Math.round(unit * .028), SANS$2);
	ctx.restore();
}
function drawShotSpotlight(ctx, W, H, unit, localT, isBright, headline) {
	const animT = localT < .005 ? .52 : localT;
	const spotOpen = easeOutCubic$1(animT / .34);
	const cardEnter = easeOutBack$1(clamp01$1((animT - .06) / .42), .72);
	const camScale = lerp$1(1.09, 1, easeOutExpo(animT / .56)) + Math.sin(animT * Math.PI) * .008;
	const floatY = Math.sin(clamp01$1((animT - .45) / .55) * Math.PI) * -unit * .009;
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .46, lerp$1(unit * .16, unit * .78, spotOpen), lerp$1(.25, 1, spotOpen));
	const titleY = Math.round(H * .145);
	ctx.save();
	ctx.globalAlpha = easeOutCubic$1(animT / .25);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, "8:00 AM MORNING RECAP · PRIVACY FIRST", W / 2, titleY, W * .86, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, headline.trim() || SHOTCRAFT_DEFAULT_HEADLINE, W / 2, titleY + Math.round(unit * .062), W * .86, 800, Math.round(unit * .056), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .86, unit * .84);
	const cardH = Math.min(H * .43, unit * .54);
	const cx = W / 2;
	const cy = H * .535 + floatY;
	const tiltRad = lerp$1(-.045, 0, easeOutCubic$1(animT / .46));
	ctx.save();
	ctx.translate(cx, cy);
	ctx.scale(camScale * lerp$1(.86, 1, cardEnter), camScale * lerp$1(.86, 1, cardEnter));
	ctx.rotate(tiltRad);
	ctx.globalAlpha = clamp01$1(animT / .18);
	ctx.shadowColor = isBright ? "rgba(8,36,107,0.22)" : "rgba(0,0,0,0.62)";
	ctx.shadowBlur = Math.round(unit * .065);
	ctx.shadowOffsetY = Math.round(unit * .032);
	roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .042));
	const cardGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
	cardGrad.addColorStop(0, "#0C2D82");
	cardGrad.addColorStop(.6, "#08205F");
	cardGrad.addColorStop(1, "#05143D");
	ctx.fillStyle = cardGrad;
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
	ctx.lineWidth = 1.8;
	ctx.stroke();
	const gleamT = clamp01$1((animT - .36) / .28);
	if (gleamT > 0 && gleamT < 1) {
		ctx.save();
		roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .042));
		ctx.clip();
		const gx = lerp$1(-cardW * .8, cardW * .9, gleamT);
		const sheen = ctx.createLinearGradient(gx - cardW * .2, -cardH / 2, gx + cardW * .2, cardH / 2);
		sheen.addColorStop(0, "rgba(255,255,255,0)");
		sheen.addColorStop(.5, "rgba(255,255,255,0.16)");
		sheen.addColorStop(1, "rgba(255,255,255,0)");
		ctx.fillStyle = sheen;
		ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
		ctx.restore();
	}
	const pad = Math.round(cardW * .07);
	const leftX = -cardW / 2 + pad;
	const topCardY = -cardH / 2 + pad;
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF9C4D";
	drawFittedText(ctx, "☀️ GOOD MORNING · 08:00 AM", leftX, topCardY + unit * .018, cardW - pad * 2, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, "Yesterday’s Call Recap", leftX, topCardY + unit * .064, cardW - pad * 2, 800, Math.round(unit * .041), SANS$2);
	const metrics = [
		{
			label: "CALLS",
			value: "14",
			accent: "#4FA3F7"
		},
		{
			label: "TALK TIME",
			value: "42m",
			accent: "#10B981"
		},
		{
			label: "EST. SPEND",
			value: "19.8 ETB",
			accent: "#FF6A00"
		}
	];
	const gap = Math.round(cardW * .032);
	const tileW = (cardW - pad * 2 - gap * 2) / 3;
	const tileH = Math.round(cardH * .34);
	const tileY = -cardH / 2 + Math.round(cardH * .42);
	metrics.forEach((m, idx) => {
		const mT = easeOutCubic$1(clamp01$1((animT - .18 - idx * .07) / .24));
		const tx = leftX + idx * (tileW + gap);
		const ty = tileY + lerp$1(18, 0, mT);
		ctx.save();
		ctx.globalAlpha = mT;
		roundRectPath$1(ctx, tx, ty, tileW, tileH, Math.round(unit * .022));
		ctx.fillStyle = "rgba(255,255,255,0.08)";
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.14)";
		ctx.lineWidth = 1.2;
		ctx.stroke();
		ctx.fillStyle = m.accent;
		ctx.textAlign = "left";
		drawFittedText(ctx, m.label, tx + tileW * .1, ty + tileH * .31, tileW * .8, 700, Math.round(unit * .017), MONO$2);
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, m.value, tx + tileW * .1, ty + tileH * .67, tileW * .82, 800, Math.round(unit * .032), MONO$2);
		ctx.restore();
	});
	const footY = cardH / 2 - pad * .85;
	ctx.fillStyle = "rgba(16, 185, 129, 0.95)";
	drawFittedText(ctx, "🔒 Totals only · Zero phone numbers on lock screen", leftX, footY, cardW - pad * 2, 600, Math.round(unit * .021), SANS$2);
	ctx.restore();
}
function drawShotDeckDeal(ctx, W, H, unit, localT, isBright) {
	const spotlightExpand = easeOutCubic$1(clamp01$1((localT - .12) / .45));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .52, lerp$1(unit * .25, unit * .88, spotlightExpand), lerp$1(.65, 1, spotlightExpand));
	const cards = [
		{
			tag: "SIM 1",
			title: "Ethio Telecom",
			stat: "198.2 ETB",
			color: "#FF6A00"
		},
		{
			tag: "SIM 2",
			title: "Safaricom ETH",
			stat: "86.3 ETB",
			color: "#10B981"
		},
		{
			tag: "08:00",
			title: "Morning Recap",
			stat: "Daily Pop",
			color: "#4FA3F7"
		},
		{
			tag: "በዓል",
			title: "Holiday Wishes",
			stat: "1-Tap Send",
			color: "#F59E0B"
		},
		{
			tag: "991",
			title: "Emergency Dial",
			stat: "Offline Ready",
			color: "#EF4444"
		},
		{
			tag: "PIN",
			title: "On-Device Lock",
			stat: "100% Private",
			color: "#8B5CF6"
		}
	];
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Built for Ethiopian Mobile Life", W / 2, Math.round(H * .15), W * .86, 800, Math.round(unit * .05), SANS$2);
	ctx.restore();
	const isWide = W > H;
	const cols = isWide ? 3 : 2;
	const rows = isWide ? 2 : 3;
	const gridW = Math.min(W * .88, unit * (isWide ? 1.38 : .88));
	const gridH = Math.min(H * .54, unit * (isWide ? .52 : .72));
	const gap = Math.round(unit * .026);
	const cardW = (gridW - gap * (cols - 1)) / cols;
	const cardH = (gridH - gap * (rows - 1)) / rows;
	const startX = (W - gridW) / 2;
	const startY = H * .24;
	const deckX = W / 2 - cardW / 2;
	const deckY = startY + gridH - cardH * .55;
	const anticPhase = clamp01$1((localT - .12) / .12);
	const anticCompress = localT < .25 ? Math.sin(anticPhase * Math.PI) * unit * .028 : 0;
	let landedCount = 0;
	cards.forEach((card, idx) => {
		const col = idx % cols;
		const row = Math.floor(idx / cols);
		const targetX = startX + col * (cardW + gap);
		const targetY = startY + row * (cardH + gap);
		const cueStart = .24 + computeDeckDealCueNormalized(idx, cards.length) * .34;
		const flightT = clamp01$1((localT - cueStart) / .15);
		const settleT = clamp01$1((localT - (cueStart + .15)) / .07);
		const shadowSettleT = clamp01$1((localT - (cueStart + .17)) / .08);
		if (flightT >= 1) landedCount += 1;
		const stackOffset = (cards.length - 1 - idx) * Math.max(3, unit * .005);
		const detJitterX = (idx * 7 % 9 - 4) * 1.5;
		const topPullBack = idx === 0 && localT < .25 ? -anticCompress * .9 : 0;
		const originX = deckX + detJitterX + topPullBack;
		const originY = deckY - stackOffset + anticCompress;
		const easedFlight = easeOutCubic$1(flightT);
		const arcLift = Math.sin(flightT * Math.PI) * unit * .068;
		const curX = lerp$1(originX, targetX, easedFlight);
		const curY = lerp$1(originY, targetY, easedFlight) - arcLift;
		let scale = 1;
		if (flightT > 0 && flightT < 1) scale = 1 + Math.sin(flightT * Math.PI) * .055;
		else if (flightT >= 1 && settleT < 1) scale = 1 + Math.sin(settleT * Math.PI) * -.016;
		const rot = flightT < 1 ? lerp$1((idx % 3 - 1) * .045, 0, easedFlight) : 0;
		if (flightT > .06 && flightT < .94) {
			const ghostT = clamp01$1(flightT - .08);
			const gx = lerp$1(originX, targetX, easeOutCubic$1(ghostT));
			const gy = lerp$1(originY, targetY, easeOutCubic$1(ghostT)) - Math.sin(ghostT * Math.PI) * unit * .068;
			ctx.save();
			ctx.globalAlpha = .2 * (1 - flightT);
			roundRectPath$1(ctx, gx, gy, cardW, cardH, Math.round(unit * .026));
			ctx.fillStyle = card.color;
			ctx.fill();
			ctx.restore();
		}
		ctx.save();
		ctx.translate(curX + cardW / 2, curY + cardH / 2);
		ctx.scale(scale, scale);
		ctx.rotate(rot);
		ctx.shadowColor = isBright ? "rgba(8,36,107,0.16)" : "rgba(0,0,0,0.52)";
		ctx.shadowBlur = lerp$1(unit * .045, unit * .014, shadowSettleT);
		ctx.shadowOffsetY = lerp$1(unit * .024, unit * .006, shadowSettleT);
		roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .026));
		ctx.fillStyle = isBright ? "#FFFFFF" : "#121B33";
		ctx.fill();
		ctx.shadowColor = "transparent";
		ctx.strokeStyle = isBright ? "#D5DFEC" : "rgba(255,255,255,0.14)";
		ctx.lineWidth = 1.4;
		ctx.stroke();
		roundRectPath$1(ctx, -cardW / 2 + cardW * .09, -cardH / 2 + cardH * .16, cardW * .16, Math.max(4, unit * .006), 3);
		ctx.fillStyle = card.color;
		ctx.fill();
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = card.color;
		drawFittedText(ctx, card.tag, -cardW / 2 + cardW * .09, -cardH / 2 + cardH * .36, cardW * .82, 800, Math.round(unit * .019), MONO$2);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, card.title, -cardW / 2 + cardW * .09, -cardH / 2 + cardH * .59, cardW * .82, 800, Math.round(unit * .029), SANS$2);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText(ctx, card.stat, -cardW / 2 + cardW * .09, -cardH / 2 + cardH * .81, cardW * .82, 700, Math.round(unit * .02), MONO$2);
		ctx.restore();
	});
	const counterY = Math.round(startY + gridH + unit * .055);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#94A3B8";
	drawFittedText(ctx, `0${landedCount} / 0${cards.length} CORE MODULES ACTIVE`, W / 2, counterY, W * .84, 700, Math.round(unit * .021), MONO$2);
	ctx.restore();
}
function drawShotGaugeEtb(ctx, W, H, unit, localT, isBright) {
	const sweep = easeOutExpo(clamp01$1((localT - .06) / .58));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .72, .92, "emerald");
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "DUAL-SIM ETB TELEMETRY", W / 2, H * .145, W * .84, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Track Every Birr Spent", W / 2, H * .145 + unit * .058, W * .86, 800, Math.round(unit * .052), SANS$2);
	ctx.restore();
	const cx = W / 2;
	const cy = H * .52;
	const radius = Math.min(W * .34, H * .24, unit * .3);
	const lineW = Math.max(14, Math.round(radius * .15));
	const startAngle = Math.PI * .78;
	const totalSpan = Math.PI * 1.44;
	ctx.save();
	ctx.lineCap = "round";
	ctx.lineWidth = lineW;
	ctx.beginPath();
	ctx.arc(cx, cy, radius, startAngle, startAngle + totalSpan);
	ctx.strokeStyle = isBright ? "rgba(8,36,107,0.12)" : "rgba(255,255,255,0.11)";
	ctx.stroke();
	const etcSpan = totalSpan * .47 * sweep;
	if (etcSpan > .01) {
		ctx.beginPath();
		ctx.arc(cx, cy, radius, startAngle, startAngle + etcSpan);
		ctx.strokeStyle = "#FF6A00";
		ctx.stroke();
	}
	const sfcSpan = totalSpan * .21 * sweep;
	if (sfcSpan > .01) {
		ctx.beginPath();
		ctx.arc(cx, cy, radius, startAngle + etcSpan + .07, startAngle + etcSpan + .07 + sfcSpan);
		ctx.strokeStyle = "#10B981";
		ctx.stroke();
	}
	ctx.restore();
	const currentEtb = (284.5 * sweep).toFixed(2);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, `${currentEtb}`, cx, cy - radius * .08, radius * 1.5, 800, Math.round(radius * .42), MONO$2);
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, "ETB THIS MONTH", cx, cy + radius * .24, radius * 1.35, 700, Math.round(radius * .12), MONO$2);
	ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
	drawFittedText(ctx, `${Math.round(68 * sweep)}% OF 420 ETB BUDGET`, cx, cy + radius * .45, radius * 1.45, 700, Math.round(radius * .1), MONO$2);
	ctx.restore();
	const pillW = Math.min(W * .4, unit * .39);
	const pillH = Math.round(unit * .092);
	const pillY = Math.round(cy + radius + unit * .055);
	const pillGap = Math.round(unit * .028);
	[{
		label: "SIM 1 · ETC",
		value: `${(198.2 * sweep).toFixed(1)} ETB`,
		dot: "#FF6A00"
	}, {
		label: "SIM 2 · SAFARICOM",
		value: `${(86.3 * sweep).toFixed(1)} ETB`,
		dot: "#10B981"
	}].forEach((it, idx) => {
		const px = cx - pillW - pillGap / 2 + idx * (pillW + pillGap);
		ctx.save();
		roundRectPath$1(ctx, px, pillY, pillW, pillH, Math.round(unit * .022));
		ctx.fillStyle = isBright ? "#FFFFFF" : "rgba(255,255,255,0.07)";
		ctx.fill();
		ctx.strokeStyle = isBright ? "#D5DFEC" : "rgba(255,255,255,0.14)";
		ctx.lineWidth = 1.2;
		ctx.stroke();
		ctx.fillStyle = it.dot;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		drawFittedText(ctx, it.label, px + pillW * .09, pillY + pillH * .34, pillW * .82, 800, Math.round(unit * .017), MONO$2);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, it.value, px + pillW * .09, pillY + pillH * .7, pillW * .82, 800, Math.round(unit * .027), MONO$2);
		ctx.restore();
	});
}
function drawShotCrashHoliday(ctx, W, H, unit, localT, isBright) {
	const punchScale = lerp$1(1.38, 1, easeOutBack$1(clamp01$1(localT / .28), .42));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .48, unit * .78, 1);
	ctx.save();
	ctx.translate(W / 2, H * .48);
	ctx.scale(punchScale, punchScale);
	const cardW = Math.min(W * .86, unit * .84);
	const cardH = Math.min(H * .48, unit * .56);
	ctx.shadowColor = isBright ? "rgba(255,106,0,0.22)" : "rgba(0,0,0,0.65)";
	ctx.shadowBlur = Math.round(unit * .06);
	ctx.shadowOffsetY = Math.round(unit * .025);
	roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .042));
	const bg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
	bg.addColorStop(0, "#0C2B7A");
	bg.addColorStop(.55, "#102454");
	bg.addColorStop(1, "#2B180E");
	ctx.fillStyle = bg;
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = "rgba(255, 166, 77, 0.45)";
	ctx.lineWidth = 2;
	ctx.stroke();
	const barW = cardW * .34;
	const barY = -cardH / 2 + cardH * .11;
	const seg = barW / 3;
	[
		"#10B981",
		"#F59E0B",
		"#EF4444"
	].forEach((c, i) => {
		roundRectPath$1(ctx, -barW / 2 + i * seg, barY, seg - 3, Math.max(5, unit * .008), 3);
		ctx.fillStyle = c;
		ctx.fill();
	});
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FFB366";
	drawFittedText(ctx, "ETHIOPIAN HOLIDAY POP WISH", 0, -cardH * .22, cardW * .86, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, "መልካም በዓል! 🎉", 0, -cardH * .04, cardW * .86, 800, Math.round(unit * .062), SANS$2);
	ctx.fillStyle = "rgba(226, 232, 240, 0.9)";
	drawFittedText(ctx, "Greet family & clients in Amharic or English in 1 tap", 0, cardH * .13, cardW * .84, 600, Math.round(unit * .024), SANS$2);
	const chips = [
		"Telegram",
		"SMS",
		"WhatsApp"
	];
	const chipW = cardW * .26;
	const chipH = Math.round(unit * .062);
	const chipGap = cardW * .035;
	const totalChipsW = chips.length * chipW + (chips.length - 1) * chipGap;
	chips.forEach((label, idx) => {
		const cT = easeOutBack$1(clamp01$1((localT - .24 - idx * .06) / .22), .9);
		const cx = -totalChipsW / 2 + idx * (chipW + chipGap);
		const cy = cardH * .28 + lerp$1(16, 0, cT);
		ctx.save();
		ctx.globalAlpha = clamp01$1(cT);
		roundRectPath$1(ctx, cx, cy, chipW, chipH, chipH / 2);
		ctx.fillStyle = idx === 0 ? "#FF6A00" : "rgba(255,255,255,0.12)";
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, label, cx + chipW / 2, cy + chipH / 2, chipW * .84, 700, Math.round(unit * .021), SANS$2);
		ctx.restore();
	});
	ctx.restore();
}
function drawShotBillSlider(ctx, W, H, unit, localT, isBright, headline) {
	const wipe = easeOutExpo(clamp01$1(((localT < .005 ? .56 : localT) - .08) / .56));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .82, .95);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, "BEFORE vs AFTER · AIRTIME CONTROL", W / 2, H * .145, W * .86, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, headline.trim() || "Know where every Birr goes.", W / 2, H * .145 + unit * .058, W * .86, 800, Math.round(unit * .05), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .86, unit * .86);
	const cardH = Math.min(H * .48, unit * .58);
	const x0 = (W - cardW) / 2;
	const y0 = H * .28;
	const r = Math.round(unit * .036);
	const splitX = x0 + cardW * lerp$1(.18, .84, wipe);
	ctx.save();
	roundRectPath$1(ctx, x0, y0, cardW, cardH, r);
	ctx.clip();
	ctx.fillStyle = "#2A1219";
	ctx.fillRect(x0, y0, cardW, cardH);
	ctx.textAlign = "right";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FCA5A5";
	drawFittedText(ctx, "BEFORE", x0 + cardW - cardW * .08, y0 + cardH * .22, cardW * .4, 800, Math.round(unit * .022), MONO$2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, "??? ETB", x0 + cardW - cardW * .08, y0 + cardH * .46, cardW * .42, 800, Math.round(unit * .056), MONO$2);
	ctx.fillStyle = "rgba(254, 202, 202, 0.85)";
	drawFittedText(ctx, "Airtime gone — no idea why", x0 + cardW - cardW * .08, y0 + cardH * .7, cardW * .46, 600, Math.round(unit * .023), SANS$2);
	ctx.save();
	ctx.beginPath();
	ctx.rect(x0, y0, Math.max(0, splitX - x0), cardH);
	ctx.clip();
	const afterGrad = ctx.createLinearGradient(x0, y0, x0 + cardW, y0 + cardH);
	afterGrad.addColorStop(0, "#0B2D82");
	afterGrad.addColorStop(1, "#07224A");
	ctx.fillStyle = afterGrad;
	ctx.fillRect(x0, y0, cardW, cardH);
	ctx.textAlign = "left";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "WITH CALL ANALYZER - ETH", x0 + cardW * .08, y0 + cardH * .22, cardW * .72, 800, Math.round(unit * .022), MONO$2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, "284.50 ETB", x0 + cardW * .08, y0 + cardH * .45, cardW * .72, 800, Math.round(unit * .062), MONO$2);
	ctx.fillStyle = "#93C5FD";
	drawFittedText(ctx, "ETC: 198.2 ETB  ·  Safaricom: 86.3 ETB", x0 + cardW * .08, y0 + cardH * .65, cardW * .78, 700, Math.round(unit * .024), SANS$2);
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "✓ Saved 135 ETB vs monthly budget", x0 + cardW * .08, y0 + cardH * .81, cardW * .78, 700, Math.round(unit * .023), SANS$2);
	ctx.restore();
	ctx.strokeStyle = "#FF6A00";
	ctx.lineWidth = Math.max(3, unit * .006);
	ctx.beginPath();
	ctx.moveTo(splitX, y0);
	ctx.lineTo(splitX, y0 + cardH);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(splitX, y0 + cardH / 2, Math.round(unit * .032), 0, Math.PI * 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.strokeStyle = "#FFFFFF";
	ctx.lineWidth = 2.5;
	ctx.stroke();
	ctx.fillStyle = "#FFFFFF";
	ctx.textAlign = "center";
	drawFittedText(ctx, "⇄", splitX, y0 + cardH / 2 + 1, unit * .05, 800, Math.round(unit * .028), SANS$2);
	ctx.restore();
	ctx.save();
	roundRectPath$1(ctx, x0, y0, cardW, cardH, r);
	ctx.strokeStyle = "rgba(255,255,255,0.22)";
	ctx.lineWidth = 1.6;
	ctx.stroke();
	ctx.restore();
}
function drawShotDualSimOrbit(ctx, W, H, unit, localT, isBright) {
	const enter = easeOutBack$1(clamp01$1(localT / .42), .75);
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .82, .96);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#4FA3F7";
	drawFittedText(ctx, "DUAL-SIM + 1-TAP USSD", W / 2, H * .14, W * .86, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Ethio Telecom & Safaricom", W / 2, H * .14 + unit * .056, W * .86, 800, Math.round(unit * .05), SANS$2);
	ctx.restore();
	const sims = [{
		badge: "SIM 1 · ETHIO TELECOM",
		etb: "198.20 ETB",
		mins: "312 min · 84 calls",
		ussd: "*804# Balance  ·  *999# Bundles",
		accent: "#FF6A00",
		grad0: "#0E2F82",
		grad1: "#1E1B3A",
		offset: -1
	}, {
		badge: "SIM 2 · SAFARICOM ETH",
		etb: "86.30 ETB",
		mins: "148 min · 41 calls",
		ussd: "*704# Balance  ·  *777# Voice",
		accent: "#10B981",
		grad0: "#093B32",
		grad1: "#0A1F2E",
		offset: 1
	}];
	const isWide = W > H;
	const cardW = isWide ? Math.min(W * .41, unit * .62) : Math.min(W * .84, unit * .82);
	const cardH = isWide ? Math.min(H * .48, unit * .46) : Math.min(H * .25, unit * .28);
	sims.forEach((sim, idx) => {
		const delayT = easeOutBack$1(clamp01$1((localT - idx * .12) / .36), .72);
		const cx = isWide ? W / 2 + sim.offset * (cardW * .54) : W / 2 + lerp$1(sim.offset * unit * .18, 0, delayT);
		const cy = isWide ? H * .54 + lerp$1(40, 0, delayT) : H * (idx === 0 ? .39 : .66) + lerp$1(32, 0, delayT);
		ctx.save();
		ctx.translate(cx, cy);
		ctx.rotate(lerp$1(sim.offset * .06, 0, enter));
		ctx.globalAlpha = clamp01$1(delayT);
		ctx.shadowColor = isBright ? "rgba(8,36,107,0.18)" : "rgba(0,0,0,0.55)";
		ctx.shadowBlur = Math.round(unit * .045);
		ctx.shadowOffsetY = Math.round(unit * .018);
		roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .032));
		const g = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
		g.addColorStop(0, sim.grad0);
		g.addColorStop(1, sim.grad1);
		ctx.fillStyle = g;
		ctx.fill();
		ctx.shadowColor = "transparent";
		ctx.strokeStyle = sim.accent;
		ctx.lineWidth = 1.8;
		ctx.stroke();
		const lx = -cardW / 2 + cardW * .08;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = sim.accent;
		drawFittedText(ctx, sim.badge, lx, -cardH * .28, cardW * .84, 800, Math.round(unit * .02), MONO$2);
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, sim.etb, lx, 0, cardW * .84, 800, Math.round(unit * .048), MONO$2);
		ctx.fillStyle = "#CBD5E1";
		drawFittedText(ctx, sim.mins, lx, cardH * .22, cardW * .84, 600, Math.round(unit * .022), SANS$2);
		ctx.fillStyle = sim.accent;
		drawFittedText(ctx, sim.ussd, lx, cardH * .37, cardW * .84, 700, Math.round(unit * .019), MONO$2);
		ctx.restore();
	});
}
function drawShotCalendarCrane(ctx, W, H, unit, localT, isBright, headline) {
	const animT = localT < .005 ? .55 : localT;
	const crane = easeOutExpo(clamp01$1(animT / .52));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .82, .96, "emerald");
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "13 MONTHS OF SUNSHINE · DUAL CALENDAR", W / 2, H * .14, W * .86, 800, Math.round(unit * .02), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, headline.trim() || "Built for Ethiopian days & safety.", W / 2, H * .14 + unit * .056, W * .86, 800, Math.round(unit * .048), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .86, unit * .84);
	const cardH = Math.min(H * .5, unit * .56);
	const cx = W / 2;
	const cy = H * .54 + lerp$1(unit * .16, 0, crane);
	ctx.save();
	ctx.translate(cx, cy);
	ctx.globalAlpha = clamp01$1(animT / .22);
	ctx.shadowColor = isBright ? "rgba(8,36,107,0.2)" : "rgba(0,0,0,0.6)";
	ctx.shadowBlur = Math.round(unit * .05);
	ctx.shadowOffsetY = Math.round(unit * .024);
	roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .036));
	ctx.fillStyle = isBright ? "#FFFFFF" : "#101B34";
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = isBright ? "#D5DFEC" : "rgba(255,255,255,0.16)";
	ctx.lineWidth = 1.6;
	ctx.stroke();
	const pad = cardW * .07;
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, "ታኅሣሥ · TAHSAS 2019 ዓ.ም", -cardW / 2 + pad, -cardH / 2 + pad * .85, cardW - pad * 2, 800, Math.round(unit * .026), SANS$2);
	const holidays = [
		{
			ec: "መስከረም 1",
			name: "Enkutatash · New Year",
			color: "#10B981"
		},
		{
			ec: "መስከረም 17",
			name: "Meskel · Finding of True Cross",
			color: "#F59E0B"
		},
		{
			ec: "ታኅሣሥ 29",
			name: "Genna · Ethiopian Christmas",
			color: "#FF6A00"
		},
		{
			ec: "ጥር 11",
			name: "Timket · Epiphany",
			color: "#4FA3F7"
		}
	];
	const rowH = (cardH - pad * 2.2) / holidays.length;
	holidays.forEach((h, i) => {
		const rT = easeOutCubic$1(clamp01$1((animT - .14 - i * .08) / .24));
		const ry = -cardH / 2 + pad * 1.45 + i * rowH + lerp$1(16, 0, rT);
		ctx.save();
		ctx.globalAlpha = rT;
		roundRectPath$1(ctx, -cardW / 2 + pad, ry, cardW - pad * 2, rowH * .82, Math.round(unit * .018));
		ctx.fillStyle = isBright ? "#F5F7FA" : "rgba(255,255,255,0.06)";
		ctx.fill();
		ctx.fillStyle = h.color;
		roundRectPath$1(ctx, -cardW / 2 + pad + 10, ry + rowH * .18, 6, rowH * .46, 3);
		ctx.fill();
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, h.name, -cardW / 2 + pad + 26, ry + rowH * .41, cardW * .56, 700, Math.round(unit * .024), SANS$2);
		ctx.textAlign = "right";
		ctx.fillStyle = h.color;
		drawFittedText(ctx, h.ec, cardW / 2 - pad - 12, ry + rowH * .41, cardW * .28, 700, Math.round(unit * .021), SANS$2);
		ctx.restore();
	});
	ctx.restore();
}
function drawShotEmergencyRadar(ctx, W, H, unit, localT, isBright) {
	const trace = easeOutExpo(clamp01$1(localT / .45));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .82, 1, "red");
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#F87171";
	drawFittedText(ctx, "OFFLINE EMERGENCY DIRECTORY · ZERO INTERNET", W / 2, H * .14, W * .88, 800, Math.round(unit * .02), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "1-Tap Ethiopian Hotlines", W / 2, H * .14 + unit * .056, W * .86, 800, Math.round(unit * .052), SANS$2);
	ctx.restore();
	const lines = [
		{
			num: "907",
			label: "Red Cross Ambulance",
			color: "#EF4444"
		},
		{
			num: "991",
			label: "Federal Police",
			color: "#3B82F6"
		},
		{
			num: "939",
			label: "Fire & Rescue",
			color: "#FF6A00"
		},
		{
			num: "997",
			label: "Traffic Police",
			color: "#10B981"
		}
	];
	const isWide = W > H;
	const cols = 2;
	const gridW = Math.min(W * .86, unit * (isWide ? 1.15 : .86));
	const gridH = Math.min(H * .48, unit * .52);
	const gap = Math.round(unit * .028);
	const cw = (gridW - gap) / cols;
	const ch = (gridH - gap) / 2;
	const sx = (W - gridW) / 2;
	const sy = H * .28;
	lines.forEach((item, idx) => {
		const itemT = easeOutBack$1(clamp01$1((localT - .1 - idx * .08) / .28), .8);
		const col = idx % 2;
		const row = Math.floor(idx / 2);
		const x = sx + col * (cw + gap);
		const y = sy + row * (ch + gap) + lerp$1(22, 0, itemT);
		ctx.save();
		ctx.globalAlpha = clamp01$1(itemT);
		roundRectPath$1(ctx, x, y, cw, ch, Math.round(unit * .028));
		ctx.fillStyle = isBright ? "#FFFFFF" : "#141928";
		ctx.fill();
		ctx.strokeStyle = item.color;
		ctx.lineWidth = lerp$1(.5, 2.4, trace);
		ctx.stroke();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = item.color;
		drawFittedText(ctx, item.num, x + cw / 2, y + ch * .4, cw * .8, 800, Math.round(unit * .064), MONO$2);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, item.label, x + cw / 2, y + ch * .74, cw * .86, 700, Math.round(unit * .024), SANS$2);
		ctx.restore();
	});
}
function drawShotQuietStack(ctx, W, H, unit, localT, isBright, headline) {
	const animT = localT < .005 ? .55 : localT;
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .52, unit * .82, .96);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, "SMART CALLBACKS & QUIET CONTACTS", W / 2, H * .14, W * .86, 800, Math.round(unit * .02), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, headline.trim() || "Closer ties. Total privacy.", W / 2, H * .14 + unit * .056, W * .86, 800, Math.round(unit * .05), SANS$2);
	ctx.restore();
	const stack = [
		{
			badge: "MISSED 10m AGO",
			name: "Dawit Kebede",
			sub: "Callback reminder active · 1 tap to dial",
			color: "#EF4444"
		},
		{
			badge: "45 DAYS QUIET",
			name: "Meron Tadesse",
			sub: "You usually call every 14 days — reconnect today",
			color: "#F59E0B"
		},
		{
			badge: "SCHEDULED 10:00 AM",
			name: "Ethio Tech HR",
			sub: "15-min heads-up alert armed",
			color: "#10B981"
		}
	];
	const cardW = Math.min(W * .86, unit * .84);
	const cardH = Math.min(H * .155, unit * .17);
	const gap = Math.round(unit * .024);
	const startY = H * .28;
	stack.forEach((item, idx) => {
		const t = easeOutBack$1(clamp01$1((animT - idx * .12) / .34), .72);
		const x = (W - cardW) / 2;
		const y = startY + idx * (cardH + gap) + lerp$1(36, 0, t);
		ctx.save();
		ctx.globalAlpha = clamp01$1(t);
		ctx.shadowColor = isBright ? "rgba(8,36,107,0.14)" : "rgba(0,0,0,0.5)";
		ctx.shadowBlur = Math.round(unit * .036);
		ctx.shadowOffsetY = Math.round(unit * .014);
		roundRectPath$1(ctx, x, y, cardW, cardH, Math.round(unit * .028));
		ctx.fillStyle = isBright ? "#FFFFFF" : "#121C36";
		ctx.fill();
		ctx.shadowColor = "transparent";
		ctx.strokeStyle = idx === 0 ? item.color : isBright ? "#D5DFEC" : "rgba(255,255,255,0.14)";
		ctx.lineWidth = idx === 0 ? 1.8 : 1.2;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = item.color;
		drawFittedText(ctx, item.badge, x + cardW * .06, y + cardH * .26, cardW * .65, 800, Math.round(unit * .018), MONO$2);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, item.name, x + cardW * .06, y + cardH * .53, cardW * .65, 800, Math.round(unit * .033), SANS$2);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText(ctx, item.sub, x + cardW * .06, y + cardH * .79, cardW * .86, 600, Math.round(unit * .02), SANS$2);
		const pillW = cardW * .2;
		const pillH = cardH * .36;
		roundRectPath$1(ctx, x + cardW - pillW - cardW * .05, y + cardH * .24, pillW, pillH, pillH / 2);
		ctx.fillStyle = item.color;
		ctx.fill();
		ctx.fillStyle = "#FFFFFF";
		ctx.textAlign = "center";
		drawFittedText(ctx, "Call", x + cardW - pillW / 2 - cardW * .05, y + cardH * .24 + pillH / 2, pillW * .8, 800, Math.round(unit * .022), SANS$2);
		ctx.restore();
	});
}
function drawShotTopCallers(ctx, W, H, unit, localT, isBright) {
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .82, .95);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#4FA3F7";
	drawFittedText(ctx, "TOP CALLERS & 14-DAY STREAK 🔥", W / 2, H * .14, W * .86, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Your Real Calling Circle", W / 2, H * .14 + unit * .056, W * .86, 800, Math.round(unit * .052), SANS$2);
	ctx.restore();
	const leaders = [
		{
			name: "Mom (እማዬ)",
			mins: 142,
			pct: .94,
			color: "#FF6A00"
		},
		{
			name: "Dawit Work",
			mins: 98,
			pct: .7,
			color: "#4FA3F7"
		},
		{
			name: "Hanna Family",
			mins: 76,
			pct: .54,
			color: "#10B981"
		},
		{
			name: "Samuel Office",
			mins: 54,
			pct: .4,
			color: "#F59E0B"
		}
	];
	const panelW = Math.min(W * .86, unit * .84);
	const panelH = Math.min(H * .5, unit * .56);
	const px = (W - panelW) / 2;
	const py = H * .27;
	ctx.save();
	roundRectPath$1(ctx, px, py, panelW, panelH, Math.round(unit * .034));
	ctx.fillStyle = isBright ? "#FFFFFF" : "#111B33";
	ctx.fill();
	ctx.strokeStyle = isBright ? "#D5DFEC" : "rgba(255,255,255,0.14)";
	ctx.lineWidth = 1.4;
	ctx.stroke();
	const pad = panelW * .07;
	const rowH = (panelH - pad * 2) / leaders.length;
	leaders.forEach((row, idx) => {
		const barT = easeOutExpo(clamp01$1((localT - .1 - idx * .09) / .36));
		const ry = py + pad + idx * rowH;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, `${idx + 1}. ${row.name}`, px + pad, ry + rowH * .28, panelW * .58, 700, Math.round(unit * .027), SANS$2);
		ctx.textAlign = "right";
		ctx.fillStyle = row.color;
		drawFittedText(ctx, `${Math.round(row.mins * barT)} min`, px + panelW - pad, ry + rowH * .28, panelW * .28, 800, Math.round(unit * .024), MONO$2);
		const trackW = panelW - pad * 2;
		const trackH = Math.max(10, Math.round(unit * .018));
		const trackY = ry + rowH * .62;
		roundRectPath$1(ctx, px + pad, trackY, trackW, trackH, trackH / 2);
		ctx.fillStyle = isBright ? "#EEF2F6" : "rgba(255,255,255,0.08)";
		ctx.fill();
		roundRectPath$1(ctx, px + pad, trackY, Math.max(trackH, trackW * row.pct * barT), trackH, trackH / 2);
		ctx.fillStyle = row.color;
		ctx.fill();
	});
	ctx.restore();
}
function drawShotPrivacyVault(ctx, W, H, unit, localT, isBright) {
	const reveal = easeOutExpo(clamp01$1(localT / .48));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .48, unit * .82, .96, "emerald");
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.globalAlpha = lerp$1(.03, .11, reveal);
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "100% LOCAL", W / 2, H * .34, W * .94, 900, Math.round(unit * .18), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .86, unit * .82);
	const cardH = Math.min(H * .44, unit * .5);
	ctx.save();
	ctx.translate(W / 2, H * .51);
	ctx.scale(lerp$1(.9, 1, reveal), lerp$1(.9, 1, reveal));
	roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .038));
	const vg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
	vg.addColorStop(0, "#072C26");
	vg.addColorStop(1, "#081C3E");
	ctx.fillStyle = vg;
	ctx.fill();
	ctx.strokeStyle = "rgba(16, 185, 129, 0.48)";
	ctx.lineWidth = 2;
	ctx.stroke();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "🔒 ZERO CLOUD CALL UPLOADS", 0, -cardH * .28, cardW * .86, 800, Math.round(unit * .022), MONO$2);
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, "Your Phone. Your Data.", 0, -cardH * .08, cardW * .86, 800, Math.round(unit * .05), SANS$2);
	const pills = [
		"4-Digit PIN",
		"Fingerprint Lock",
		"JSON / CSV / PDF"
	];
	const pw = cardW * .28;
	const ph = Math.round(unit * .06);
	const gap = cardW * .028;
	const totalW = pills.length * pw + (pills.length - 1) * gap;
	pills.forEach((p, idx) => {
		const pT = easeOutBack$1(clamp01$1((localT - .2 - idx * .08) / .24), .85);
		const x = -totalW / 2 + idx * (pw + gap);
		const y = cardH * .16 + lerp$1(16, 0, pT);
		ctx.save();
		ctx.globalAlpha = clamp01$1(pT);
		roundRectPath$1(ctx, x, y, pw, ph, ph / 2);
		ctx.fillStyle = "rgba(16, 185, 129, 0.18)";
		ctx.fill();
		ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
		ctx.lineWidth = 1.2;
		ctx.stroke();
		ctx.fillStyle = "#ECFDF5";
		drawFittedText(ctx, p, x + pw / 2, y + ph / 2, pw * .86, 700, Math.round(unit * .019), SANS$2);
		ctx.restore();
	});
	ctx.restore();
}
function drawShotUpdateHero(ctx, W, H, unit, localT, isBright, headline) {
	const animT = localT < .005 ? .54 : localT;
	const burstT = easeOutBack$1(clamp01$1(animT / .38), .9);
	const subT = easeOutCubic$1(clamp01$1((animT - .14) / .34));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .44, lerp$1(unit * .22, unit * .86, easeOutCubic$1(animT / .42)), 1, "orange");
	const pillW = Math.min(W * .62, unit * .46);
	const pillH = Math.round(unit * .068);
	const pillY = Math.round(H * .19);
	ctx.save();
	ctx.translate(W / 2, pillY);
	ctx.scale(lerp$1(.75, 1, burstT), lerp$1(.75, 1, burstT));
	ctx.globalAlpha = clamp01$1(animT / .16);
	roundRectPath$1(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, `NEW UPDATE · v${APP_VERSION}`, 0, 0, pillW * .86, 800, Math.round(unit * .025), MONO$2);
	ctx.restore();
	ctx.save();
	ctx.globalAlpha = subT;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, headline.trim() || `v1.0.9 is here. Faster. Smarter.`, W / 2, Math.round(H * .305), W * .88, 800, Math.round(unit * .056), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .88, unit * .84);
	const cardH = Math.min(H * .44, unit * .54);
	const cx = W / 2;
	const cy = H * .585;
	ctx.save();
	ctx.translate(cx, cy + lerp$1(28, 0, subT));
	ctx.globalAlpha = subT;
	ctx.shadowColor = isBright ? "rgba(8,36,107,0.18)" : "rgba(0,0,0,0.58)";
	ctx.shadowBlur = Math.round(unit * .055);
	ctx.shadowOffsetY = Math.round(unit * .024);
	roundRectPath$1(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * .038));
	const cg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
	cg.addColorStop(0, "#0C2D82");
	cg.addColorStop(1, "#06153C");
	ctx.fillStyle = cg;
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = "rgba(255, 106, 0, 0.45)";
	ctx.lineWidth = 1.8;
	ctx.stroke();
	const items = [
		{
			tag: "NEW",
			label: "Guided Profile & Instant Save",
			accent: "#FF6A00"
		},
		{
			tag: "CLEAN",
			label: "Compact & Labeled Contacts",
			accent: "#4FA3F7"
		},
		{
			tag: "LOCK",
			label: "Auto 5-Min Fingerprint / PIN",
			accent: "#10B981"
		}
	];
	const pad = Math.round(cardW * .068);
	const rowGap = Math.round(cardH * .06);
	const rowH = Math.round((cardH - pad * 2 - rowGap * 2) / 3);
	items.forEach((row, idx) => {
		const rT = easeOutCubic$1(clamp01$1((animT - .22 - idx * .09) / .24));
		const rx = -cardW / 2 + pad;
		const ry = -cardH / 2 + pad + idx * (rowH + rowGap) + lerp$1(14, 0, rT);
		ctx.save();
		ctx.globalAlpha = rT;
		roundRectPath$1(ctx, rx, ry, cardW - pad * 2, rowH, Math.round(unit * .02));
		ctx.fillStyle = "rgba(255,255,255,0.08)";
		ctx.fill();
		ctx.strokeStyle = "rgba(255,255,255,0.12)";
		ctx.lineWidth = 1;
		ctx.stroke();
		const tagW = Math.round(cardW * .18);
		roundRectPath$1(ctx, rx + cardW * .03, ry + rowH * .22, tagW, rowH * .56, Math.round(unit * .012));
		ctx.fillStyle = row.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, row.tag, rx + cardW * .03 + tagW / 2, ry + rowH / 2, tagW * .84, 800, Math.round(unit * .018), MONO$2);
		ctx.textAlign = "left";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, row.label, rx + tagW + cardW * .06, ry + rowH / 2, cardW - pad * 2 - tagW - cardW * .09, 700, Math.round(unit * .028), SANS$2);
		ctx.restore();
	});
	ctx.restore();
}
function drawShotUpdateSpeed(ctx, W, H, unit, localT, isBright) {
	const wipeT = easeOutExpo(clamp01$1(((localT < .005 ? .58 : localT) - .08) / .5));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .5, unit * .85, .95, "emerald");
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "OFFLINE-FIRST ENGINE", W / 2, Math.round(H * .145), W * .84, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Instant Open. Zero Wait.", W / 2, Math.round(H * .21), W * .86, 800, Math.round(unit * .054), SANS$2);
	ctx.restore();
	const cardW = Math.min(W * .86, unit * .82);
	const cardH = Math.min(H * .48, unit * .56);
	const cardX = W / 2 - cardW / 2;
	const cardY = H * .305;
	ctx.save();
	roundRectPath$1(ctx, cardX, cardY, cardW, cardH, Math.round(unit * .04));
	ctx.fillStyle = isBright ? "#FFFFFF" : "#0B152C";
	ctx.fill();
	ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
	ctx.lineWidth = 2;
	ctx.stroke();
	const meterY = cardY + cardH * .3;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#10B981";
	drawFittedText(ctx, "0ms", W / 2, meterY, cardW * .72, 900, Math.round(unit * .13), MONO$2);
	ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
	drawFittedText(ctx, "Instant Local Profile & Call Log Save", W / 2, meterY + unit * .095, cardW * .84, 700, Math.round(unit * .025), SANS$2);
	const barW = cardW * .78;
	const barH = Math.round(unit * .022);
	const barX = W / 2 - barW / 2;
	const barY = cardY + cardH * .66;
	roundRectPath$1(ctx, barX, barY, barW, barH, barH / 2);
	ctx.fillStyle = isBright ? "rgba(8,36,107,0.1)" : "rgba(255,255,255,0.12)";
	ctx.fill();
	roundRectPath$1(ctx, barX, barY, Math.max(barH, barW * wipeT), barH, barH / 2);
	ctx.fillStyle = "#10B981";
	ctx.fill();
	ctx.fillStyle = isBright ? "#08246B" : "#ECFDF5";
	drawFittedText(ctx, wipeT > .78 ? "✓ Cloud Sync Auto-Recovered" : "Works 100% Without Internet", W / 2, barY + unit * .068, cardW * .84, 700, Math.round(unit * .024), SANS$2);
	ctx.restore();
}
function drawShotUpdateUi(ctx, W, H, unit, localT, isBright) {
	const animT = localT < .005 ? .6 : localT;
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .48, unit * .85, .95);
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, `CRAFTED FOR v${APP_VERSION}`, W / 2, Math.round(H * .145), W * .84, 800, Math.round(unit * .021), MONO$2);
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, "Cleaner. Simpler. Faster.", W / 2, Math.round(H * .21), W * .86, 800, Math.round(unit * .052), SANS$2);
	ctx.restore();
	const cards = [
		{
			icon: "★",
			title: "Saved Contacts Choice",
			detail: "Front Wish, Schedule & Details · Compact or Labeled",
			color: "#FF6A00"
		},
		{
			icon: "Aa",
			title: "Large Outfit & 1-Tap Dial",
			detail: "Crisp defaults, clearer heatmap & faster modals",
			color: "#4FA3F7"
		},
		{
			icon: "🔒",
			title: "Auto 5-Min App Lock",
			detail: "Fingerprint ON automatically with PIN fallback",
			color: "#10B981"
		}
	];
	const cardW = Math.min(W * .88, unit * .84);
	const cardH = Math.round(unit * .142);
	const gap = Math.round(unit * .028);
	const startY = H * .31;
	cards.forEach((c, idx) => {
		const enterT = easeOutBack$1(clamp01$1((animT - .1 - idx * .12) / .28), .85);
		const x = W / 2 - cardW / 2;
		const y = startY + idx * (cardH + gap) + lerp$1(28, 0, enterT);
		ctx.save();
		ctx.globalAlpha = clamp01$1(enterT);
		roundRectPath$1(ctx, x, y, cardW, cardH, Math.round(unit * .03));
		ctx.fillStyle = isBright ? "#FFFFFF" : "#0D1733";
		ctx.fill();
		ctx.strokeStyle = isBright ? "rgba(8,36,107,0.12)" : "rgba(255,255,255,0.14)";
		ctx.lineWidth = 1.5;
		ctx.stroke();
		const badgeS = Math.round(cardH * .56);
		const bx = x + Math.round(cardH * .24);
		const by = y + (cardH - badgeS) / 2;
		roundRectPath$1(ctx, bx, by, badgeS, badgeS, Math.round(badgeS * .28));
		ctx.fillStyle = c.color;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, c.icon, bx + badgeS / 2, by + badgeS / 2, badgeS * .7, 800, Math.round(badgeS * .52), SANS$2);
		ctx.textAlign = "left";
		const tx = bx + badgeS + Math.round(unit * .03);
		const tw = x + cardW - tx - Math.round(unit * .03);
		ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
		drawFittedText(ctx, c.title, tx, y + cardH * .37, tw, 800, Math.round(unit * .031), SANS$2);
		ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
		drawFittedText(ctx, c.detail, tx, y + cardH * .68, tw, 600, Math.round(unit * .022), SANS$2);
		ctx.restore();
	});
}
function drawShotWordmarkOutro(ctx, W, H, unit, localT, isBright, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel) {
	const shrinkT = easeOutExpo(clamp01$1(localT / .42));
	const revealT = easeOutCubic$1(clamp01$1((localT - .2) / .34));
	drawBrushedGraphiteStage(ctx, W, H, isBright, W * .5, H * .44, unit * .82, 1);
	const hasQr = Boolean(showEndCardQr && qrMatrix && qrMatrix.size > 0);
	const logoSize = Math.round(lerp$1(unit * .28, unit * .16, shrinkT));
	const logoY = Math.round(H * (hasQr ? .24 : .34));
	ctx.save();
	ctx.shadowColor = "rgba(255, 106, 0, 0.34)";
	ctx.shadowBlur = Math.round(unit * .05);
	roundRectPath$1(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * .26));
	ctx.fillStyle = "#08246B";
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.strokeStyle = "rgba(255,255,255,0.28)";
	ctx.lineWidth = 2;
	ctx.stroke();
	if (logoImage) {
		ctx.save();
		roundRectPath$1(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * .26));
		ctx.clip();
		ctx.drawImage(logoImage, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize);
		ctx.restore();
	} else {
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedText(ctx, "CA", W / 2, logoY, logoSize * .7, 800, Math.round(logoSize * .44), SANS$2);
	}
	ctx.restore();
	ctx.save();
	ctx.globalAlpha = revealT;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = isBright ? "#08246B" : "#FFFFFF";
	drawFittedText(ctx, APP_NAME, W / 2, logoY + logoSize * .82, W * .86, 800, Math.round(unit * .058), SANS$2);
	ctx.fillStyle = "#FF6A00";
	drawFittedText(ctx, `v${APP_VERSION} · 100% PRIVATE ON-DEVICE`, W / 2, logoY + logoSize * .82 + unit * .056, W * .84, 700, Math.round(unit * .022), MONO$2);
	let ctaY = logoY + logoSize * .82 + unit * .145;
	if (hasQr && qrMatrix) {
		const qrBox = Math.round(Math.min(unit * .28, H * .2));
		const qx = Math.round(W / 2 - qrBox / 2);
		const qy = Math.round(logoY + logoSize * .82 + unit * .095);
		const pad = Math.round(qrBox * .08);
		roundRectPath$1(ctx, qx, qy, qrBox, qrBox, Math.round(unit * .024));
		ctx.fillStyle = "#FFFFFF";
		ctx.fill();
		const cell = (qrBox - pad * 2) / qrMatrix.size;
		ctx.fillStyle = "#08246B";
		for (let r = 0; r < qrMatrix.size; r++) for (let c = 0; c < qrMatrix.size; c++) if (qrMatrix.data[r * qrMatrix.size + c]) ctx.fillRect(qx + pad + c * cell, qy + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
		ctaY = qy + qrBox + unit * .065;
	}
	const pillW = Math.min(W * .78, unit * .64);
	const pillH = Math.round(unit * .084);
	roundRectPath$1(ctx, W / 2 - pillW / 2, ctaY - pillH / 2, pillW, pillH, pillH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	ctx.fillStyle = "#FFFFFF";
	drawFittedText(ctx, ctaText.trim() || "Download Free on Telegram", W / 2, ctaY, pillW * .86, 800, Math.round(unit * .028), SANS$2);
	ctx.fillStyle = isBright ? "#4B5563" : "#94A3B8";
	drawFittedText(ctx, qrLabel || socialHandle || "t.me/callanalyzer_eth", W / 2, ctaY + pillH * .85, W * .84, 700, Math.round(unit * .022), MONO$2);
	ctx.restore();
}
function renderShotCraftFrame(params) {
	const { ctx, width: W, height: H, tSec, totalDurationSec, sceneId, sceneIndex, sceneCount, localT, isBrightPalette, headline, ctaText, socialHandle, logoImage, captionMode = "off", captionText = "", showEndCardQr = false, qrMatrix = null, qrLabel = "" } = params;
	const unit = Math.min(W, H);
	const enter = sceneIndex === 0 && localT < .005 ? 1 : easeOutCubic$1(clamp01$1(localT / .12));
	const exit = 1 - easeOutCubic$1(clamp01$1((localT - .93) / .07));
	const alpha = sceneIndex === sceneCount - 1 ? enter : enter * exit;
	ctx.save();
	switch (sceneId) {
		case "shotcraft_spotlight":
			drawShotSpotlight(ctx, W, H, unit, localT, isBrightPalette, headline);
			break;
		case "shotcraft_deck_deal":
			drawShotDeckDeal(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_gauge_etb":
			drawShotGaugeEtb(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_crash_holiday":
			drawShotCrashHoliday(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_bill_slider":
			drawShotBillSlider(ctx, W, H, unit, localT, isBrightPalette, headline);
			break;
		case "shotcraft_dual_sim_orbit":
			drawShotDualSimOrbit(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_calendar_crane":
			drawShotCalendarCrane(ctx, W, H, unit, localT, isBrightPalette, headline);
			break;
		case "shotcraft_emergency_radar":
			drawShotEmergencyRadar(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_quiet_stack":
			drawShotQuietStack(ctx, W, H, unit, localT, isBrightPalette, headline);
			break;
		case "shotcraft_top_callers":
			drawShotTopCallers(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_privacy_vault":
			drawShotPrivacyVault(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_update_hero":
			drawShotUpdateHero(ctx, W, H, unit, localT, isBrightPalette, headline);
			break;
		case "shotcraft_update_speed":
			drawShotUpdateSpeed(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_update_ui":
			drawShotUpdateUi(ctx, W, H, unit, localT, isBrightPalette);
			break;
		case "shotcraft_wordmark_outro": drawShotWordmarkOutro(ctx, W, H, unit, localT, isBrightPalette, ctaText, socialHandle, logoImage, showEndCardQr, qrMatrix, qrLabel);
	}
	if (alpha < .995) {
		ctx.fillStyle = isBrightPalette ? `rgba(238,242,248,${(1 - alpha).toFixed(3)})` : `rgba(7,11,20,${(1 - alpha).toFixed(3)})`;
		ctx.fillRect(0, 0, W, H);
	}
	ctx.restore();
	const padX = Math.round(W * .055);
	const topY = Math.round(H * .036);
	const meta = PROMO_SHOTCRAFT_SCENE_CATALOG[sceneId];
	drawRecipeTag(ctx, padX, topY, unit, meta.recipeName, String(sceneIndex + 1).padStart(2, "0"), isBrightPalette);
	const barW = Math.round(W * .24);
	const barH = Math.max(5, Math.round(unit * .007));
	const barX = W - padX - barW;
	const barY = topY + Math.round(unit * .022);
	roundRectPath$1(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
	ctx.fillStyle = isBrightPalette ? "rgba(8,36,107,0.12)" : "rgba(255,255,255,0.18)";
	ctx.fill();
	const prog = clamp01$1(tSec % Math.max(.1, totalDurationSec) / Math.max(.1, totalDurationSec));
	roundRectPath$1(ctx, barX, barY - barH / 2, Math.max(barH, barW * prog), barH, barH / 2);
	ctx.fillStyle = "#FF6A00";
	ctx.fill();
	if (captionMode !== "off" && captionText.trim()) drawCaptionOverlay(ctx, W, H, unit, localT, captionText, isBrightPalette);
}
// src/lib/promoStories.ts
var PROMO_STORIES = [
	{
		id: "interview",
		title: "01. Job Interview Saved",
		shortLabel: "Job Interview Saved",
		tagline: "Scheduled next week’s HR interview call — reminder saved the big day.",
		defaultHeadline: "HR called for next Tuesday’s interview.",
		scenes: [
			{
				id: "story_interview_call",
				shortTitle: "HR Call Arrives",
				durationSec: 4.2
			},
			{
				id: "story_interview_schedule",
				shortTitle: "Schedule Call",
				durationSec: 4.5
			},
			{
				id: "story_interview_saved",
				shortTitle: "Alert Saves Day",
				durationSec: 4.6
			},
			{
				id: "story_interview_cta",
				shortTitle: "Never Miss Again",
				durationSec: 4
			}
		]
	},
	{
		id: "birthday",
		title: "02. Friend’s Birthday Reminder",
		shortLabel: "Friend’s Birthday",
		tagline: "8:00 AM birthday alert + instant Amharic wish before anyone else.",
		defaultHeadline: "You almost forgot Dawit’s birthday.",
		scenes: [
			{
				id: "story_birthday_alert",
				shortTitle: "8 AM Alert",
				durationSec: 4.2
			},
			{
				id: "story_birthday_compose",
				shortTitle: "Amharic Wish",
				durationSec: 4.5
			},
			{
				id: "story_birthday_sent",
				shortTitle: "First to Greet",
				durationSec: 4.4
			},
			{
				id: "story_birthday_cta",
				shortTitle: "Every Birthday",
				durationSec: 4
			}
		]
	},
	{
		id: "emergency",
		title: "03. Urgent Emergency Call",
		shortLabel: "Urgent Emergency",
		tagline: "Seconds mattered — instant 1-tap dial to 907 Ambulance & 991 Police.",
		defaultHeadline: "When seconds matter, don’t search.",
		scenes: [
			{
				id: "story_emergency_panic",
				shortTitle: "Urgent Moment",
				durationSec: 4.2
			},
			{
				id: "story_emergency_dial",
				shortTitle: "907 / 991 List",
				durationSec: 4.4
			},
			{
				id: "story_emergency_connected",
				shortTitle: "907 Connected",
				durationSec: 4.5
			},
			{
				id: "story_emergency_cta",
				shortTitle: "Always Ready",
				durationSec: 4
			}
		]
	},
	{
		id: "quietSelam",
		title: "04. Quiet Call: Selam & Meron",
		shortLabel: "Quiet Call: Selam",
		tagline: "Selam hadn’t called her university friend in 45 days — one nudge reconnected them.",
		defaultHeadline: "Selam hadn’t called Meron in 45 days.",
		scenes: [
			{
				id: "story_selam_quiet",
				shortTitle: "45 Days Quiet",
				durationSec: 4.3
			},
			{
				id: "story_selam_insight",
				shortTitle: "Rhythm Check",
				durationSec: 4.4
			},
			{
				id: "story_selam_reconnect",
				shortTitle: "28-Min Catch-Up",
				durationSec: 4.6
			},
			{
				id: "story_selam_cta",
				shortTitle: "Keep Ties Alive",
				durationSec: 4
			}
		]
	},
	{
		id: "holiday",
		title: "05. Holiday Calendar & Wishes",
		shortLabel: "Holiday & Wishes",
		tagline: "Checked Genna on the Ethiopian calendar & greeted loved ones in Amharic.",
		defaultHeadline: "Check Ethiopian holidays. Greet in seconds.",
		scenes: [
			{
				id: "story_holiday_calendar",
				shortTitle: "Check Calendar",
				durationSec: 4.3
			},
			{
				id: "story_holiday_detail",
				shortTitle: "Genna Details",
				durationSec: 4.4
			},
			{
				id: "story_holiday_wishes",
				shortTitle: "Send Wishes",
				durationSec: 4.6
			},
			{
				id: "story_holiday_cta",
				shortTitle: "Every Holiday",
				durationSec: 4
			}
		]
	}
];
var STORY_SCENE_SET = new Set(PROMO_STORIES.flatMap((story) => story.scenes.map((sc) => sc.id)));
function isPromoStorySceneId(id) {
	return STORY_SCENE_SET.has(id);
}
function getPromoStoryById(id) {
	return PROMO_STORIES.find((s) => s.id === id) ?? PROMO_STORIES[0];
}
function getStoryScenePromoCopy(id, headline) {
	const customHook = headline.trim();
	switch (id) {
		case "story_interview_call": return {
			kicker: "Story 01 · Monday 2:15 PM",
			title: customHook || "HR called for next Tuesday’s interview.",
			subtitle: "A busy week ahead makes it easy to forget an important scheduled call.",
			bullet1: "Incoming Ethio Tech HR call logged automatically",
			bullet2: "Tap once to lock next week’s interview reminder"
		};
		case "story_interview_schedule": return {
			kicker: "Act 02 · Scheduled in Seconds",
			title: "Set Exact Date, Time & Early Alert",
			subtitle: "Pick next Tuesday 10:00 AM, add your interview note, and set a 15-min heads-up.",
			bullet1: "Dual Ethiopian & Gregorian date confirmation",
			bullet2: "Saves right inside your on-device Call Calendar"
		};
		case "story_interview_saved": return {
			kicker: "Act 03 · Next Tuesday · 9:45 AM",
			title: "The Reminder That Saved the Interview",
			subtitle: "15 minutes early, Call Analyzer - ETH alerts you so you dial in calm and prepared.",
			bullet1: "One-tap Call Now directly from the reminder",
			bullet2: "Connected on time — zero missed opportunities"
		};
		case "story_interview_cta": return {
			kicker: "Never Miss Career Moments",
			title: "Schedule Every Important Callback",
			subtitle: "Turn important phone calls into reliable reminders that protect your future.",
			bullet1: "Private on-device call scheduling & alerts",
			bullet2: "Built for Ethiopian Dual-SIM everyday life"
		};
		case "story_birthday_alert": return {
			kicker: "Story 02 · 8:00 AM Morning Alert",
			title: customHook || "You almost forgot Dawit’s birthday.",
			subtitle: "Mornings get hectic—at 8:00 AM sharp, Call Analyzer - ETH pops up right on time.",
			bullet1: "Automatic morning birthday notifications",
			bullet2: "Works with Ethiopian & Gregorian birthdays"
		};
		case "story_birthday_compose": return {
			kicker: "Act 02 · Instant Wish Composer",
			title: "Warm Amharic & English Greetings",
			subtitle: "Pick a heartfelt birthday template, customize Dawit’s name, and tap Telegram.",
			bullet1: "Ready-made Amharic & English birthday wishes",
			bullet2: "Direct share to Telegram, WhatsApp, or SMS"
		};
		case "story_birthday_sent": return {
			kicker: "Act 03 · First to Celebrate",
			title: "Sent Before Anyone Else Woke Up",
			subtitle: "Dawit lights up seeing you remembered first—and your greeter streak grows.",
			bullet1: "Instant delivery confirmation & quick callback",
			bullet2: "Keep close friends feeling truly remembered"
		};
		case "story_birthday_cta": return {
			kicker: "Celebrate Every Friend",
			title: "Never Forget a Birthday Again",
			subtitle: "Save birthdays once and let Call Analyzer - ETH remind you every year at 8 AM.",
			bullet1: "Dual EC / GC birthday tracking built in",
			bullet2: "One-tap wishes in Amharic & English"
		};
		case "story_emergency_panic": return {
			kicker: "Story 03 · 11:18 PM · Urgent",
			title: customHook || "When seconds matter, don’t search.",
			subtitle: "In an emergency, nobody has time to search online for the right local number.",
			bullet1: "Instant offline Emergency Hotlines shortcut",
			bullet2: "Preloaded Ethiopian national & Addis shortcodes"
		};
		case "story_emergency_dial": return {
			kicker: "Act 02 · Verified Ethiopian Codes",
			title: "991 Police · 907 Ambulance · 939 Fire",
			subtitle: "Clear Amharic & English emergency labels let anyone tap the right help fast.",
			bullet1: "Verified 24/7 Police, Ambulance, Fire & Power codes",
			bullet2: "Large touch targets built for stressful moments"
		};
		case "story_emergency_connected": return {
			kicker: "Act 03 · Connected in 2 Seconds",
			title: "Dialed 907 Ambulance in One Tap",
			subtitle: "Direct native dial launches immediately—help is on the way without delay.",
			bullet1: "Toll-free emergency dispatch connection",
			bullet2: "Works even with zero mobile internet"
		};
		case "story_emergency_cta": return {
			kicker: "Safety Always One Tap Away",
			title: "Keep Every Emergency Number Ready",
			subtitle: "Have verified Ethiopian emergency hotlines right inside your daily call companion.",
			bullet1: "100% offline emergency directory included",
			bullet2: "Free Android companion for every household"
		};
		case "story_selam_quiet": return {
			kicker: "Story 04 · Quiet Contacts Alert",
			title: customHook || "Selam hadn’t called Meron in 45 days.",
			subtitle: "Work and daily routines flew by—Call Analyzer - ETH gently spotted the silence.",
			bullet1: "Learns your natural calling rhythm privately",
			bullet2: "Highlights overdue close friends without nagging"
		};
		case "story_selam_insight": return {
			kicker: "Act 02 · Friendship Rhythm",
			title: "Normally Every 2 Weeks — Now 45 Days",
			subtitle: "Selam opens Meron’s contact rhythm, sees their history, and taps Call Now.",
			bullet1: "Shows last call date & typical catch-up pace",
			bullet2: "Respects quiet hours & saved contacts only"
		};
		case "story_selam_reconnect": return {
			kicker: "Act 03 · Reconnected in One Tap",
			title: "45 Days of Silence Turned Into 28 Minutes",
			subtitle: "One quick tap brought two university friends right back into laughter.",
			bullet1: "Quiet alert cleared automatically after calling",
			bullet2: "Weekly reconnect goal completed 3/3"
		};
		case "story_selam_cta": return {
			kicker: "Keep Real Friendships Alive",
			title: "Never Let Close Friends Drift Away",
			subtitle: "Gentle Quiet-Contact nudges remind you to call the people who truly matter.",
			bullet1: "Private on-device relationship rhythm tracker",
			bullet2: "Built for family, classmates & close friends"
		};
		case "story_holiday_calendar": return {
			kicker: "Story 05 · 13-Month Ethiopian Calendar",
			title: customHook || "Check Ethiopian holidays. Greet in seconds.",
			subtitle: "Open the dual Ethiopian / Gregorian calendar and spot upcoming holidays instantly.",
			bullet1: "Full 13-month Ethiopian calendar with GC dates",
			bullet2: "Clear holiday, birthday & scheduled call markers"
		};
		case "story_holiday_detail": return {
			kicker: "Act 02 · Dual EC / GC Details",
			title: "Genna (ገና) · Tahsas 29 EC · Jan 7",
			subtitle: "Tap Tahsas 29 to see the holiday countdown and the family & friends to greet.",
			bullet1: "Accurate Ethiopian holidays from Enkutatash to Fasika",
			bullet2: "Jump straight from the calendar into Wish Composer"
		};
		case "story_holiday_wishes": return {
			kicker: "Act 03 · Warm Holiday Greetings",
			title: "Send Beautiful Amharic Wishes in 1 Tap",
			subtitle: "Ready-made Amharic holiday wishes share directly to Telegram, WhatsApp, or SMS.",
			bullet1: "Authentic holiday greetings written in Amharic & English",
			bullet2: "Greet mom, dad, and close friends in seconds"
		};
		case "story_holiday_cta": return {
			kicker: "Every Ethiopian Holiday Built In",
			title: "Calendar & Wishes Together in One App",
			subtitle: "Track Ethiopian holidays and send warm greetings without switching apps.",
			bullet1: "Enkutatash · Meskel · Genna · Timket · Fasika",
			bullet2: "Download Call Analyzer - ETH for Android"
		};
	}
}
var AMHARIC_STORY_SCENE_LINES = {
	story_interview_call: "ሰኞ ከሰዓት፣ ለሚቀጥለው ሳምንት ማክሰኞ ጠዋት የሥራ ቃለ መጠይቅ ጥሪ ደረሰዎት። በሥራ ብዛት ግን... ሊረሱት ይችላሉ!",
	story_interview_schedule: "በኮል አናላይዘር ኢትዮጵያ ውስጥ፣ ቀኑን፣ ሰዓቱን እና ማስታወሻውን፣ በአንድ ንክኪ በቀላሉ ያስቀምጡ።",
	story_interview_saved: "ማክሰኞ ጠዋት፣ ከቃለ መጠይቁ አሥራ አምስት ደቂቃ በፊት አፑ አስታውሶዎት፣ በሰዓቱ በመደወል ዕድልዎን አዳነ!",
	story_interview_cta: "አስፈላጊ የሥራ እና የሕይወት ጥሪዎች እንዳያመልጥዎት፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!",
	story_birthday_alert: "ጠዋት ሁለት ሰዓት ላይ፣ የቅርብ ጓደኛዎ ዳዊት ልደት መሆኑን አፑ በትክክል አስታወሰዎት!",
	story_birthday_compose: "ሳይጨነቁ፣ የተዘጋጀውን ውብ የአማርኛ የልደት መልካም ምኞት መርጠው፣ በቴሌግራም ይላኩ።",
	story_birthday_sent: "ከማንም ቀድመው በማስታወስዎ፣ ዳዊት በጣኣም ተደሰተ! ወዳጅነትዎም ይበልጥ ጠነከረ።",
	story_birthday_cta: "የወዳጆችዎን ልደት መቼም እንዳይረሱ፣ ኮል አናላይዘር ኢትዮጵያን ዛሬውኑ ይጫኑ!",
	story_emergency_panic: "በድንገተኛ አደጋ ጊዜ፣ ሰከንዶች ወሳኝ ናቸው... ትክክለኛውን የአደጋ ቁጥር ለመፈለግ ጊዜ የለም!",
	story_emergency_dial: "ኮል አናላይዘር ኢትዮጵያ፣ ዘጠኝ መቶ ዘጠና አንድ ፖሊስ፣ ዘጠኝ መቶ ሰባት አምቡላንስ፣ እና ዘጠኝ መቶ ሰላሳ ዘጠኝ እሳት አደጋን በአንድ ቦታ ያቀርባል።",
	story_emergency_connected: "በአንድ ንክኪ፣ ዘጠኝ መቶ ሰባት አምቡላንስን በሁለት ሰከንድ ውስጥ ደውለው፣ አስቸኳይ እርዳታ አገኙ!",
	story_emergency_cta: "ያለ ኢንተርኔትም የሚሠራ የአደጋ ጊዜ ደዋይ በስልክዎ እንዲኖር፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!",
	story_selam_quiet: "ሰላም በሥራ ምክንያት፣ የዩኒቨርሲቲ ጓደኛዋን ሜሮንን ሳትደውልላት፣ አርባ አምስት ቀናት አለፉ...",
	story_selam_insight: "የኮል አናላይዘር ዝም ያሉ ወዳጆች ማስታወሻ፣ ሰላምን ቀስ ብሎ አስታወሳት፤ ወዲያውኑም ደወለች።",
	story_selam_reconnect: "የአርባ አምስት ቀን ዝምታ፣ በሃያ ስምንት ደቂቃ ደስተኛ ወግ እና ሳቅ ተቀየረ!",
	story_selam_cta: "የምትወዷቸውን ጓደኞች እንዳትርቁ፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!",
	story_holiday_calendar: "በዓል ሲቀርብ፣ በአፑ የኢትዮጵያ ካላንደር ላይ ቀኑን በግልጽ በአንድ ጊዜ ይመልከቱ።",
	story_holiday_detail: "ታኅሣሥ ሃያ ዘጠኝ የገና በዓል መድረሱን፣ እና መልካም ምኞት የሚልኩላቸውን ቤተሰቦች በቀላሉ ይዩ።",
	story_holiday_wishes: "ውብ የአማርኛ የበዓል መልካም ምኞት፣ በአንድ ንክኪ ለቤተሰብ እና ለጓደኞች ይላኩ!",
	story_holiday_cta: "የኢትዮጵያ ካላንደር እና የበዓል ምኞቶች በአንድ አፕ! ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!"
};
var ENGLISH_STORY_SCENE_LINES = {
	story_interview_call: "Monday afternoon, HR calls with a final job interview for next Tuesday at 10 AM — easy to forget in a busy week.",
	story_interview_schedule: "In Call Analyzer Ethiopia, you lock in the date, time, and note with one tap.",
	story_interview_saved: "Next Tuesday at 9:45 AM, the reminder pops up right on time — you dial in calm and nail the interview.",
	story_interview_cta: "Never miss career-changing calls. Download Call Analyzer Ethiopia for Android today.",
	story_birthday_alert: "At 8 AM sharp, Call Analyzer Ethiopia alerts you that today is your close friend Dawit’s birthday.",
	story_birthday_compose: "Pick a warm Amharic or English birthday wish and send it via Telegram in seconds.",
	story_birthday_sent: "You were the very first friend to celebrate him, brightening his whole morning.",
	story_birthday_cta: "Never forget a friend’s birthday again. Download Call Analyzer Ethiopia today.",
	story_emergency_panic: "In a late-night emergency, every second counts and nobody has time to search for hotline numbers.",
	story_emergency_dial: "Open Call Analyzer Ethiopia for instant offline access to 991 Police, 907 Ambulance, and 939 Fire.",
	story_emergency_connected: "One tap dials 907 Ambulance in two seconds flat so urgent help is immediately on the way.",
	story_emergency_cta: "Keep verified Ethiopian emergency hotlines one tap away. Download Call Analyzer Ethiopia.",
	story_selam_quiet: "Work got busy, and Selam didn’t realize forty-five days had passed since calling her university friend Meron.",
	story_selam_insight: "Call Analyzer’s Quiet Contacts gently nudged Selam with their usual two-week friendship rhythm.",
	story_selam_reconnect: "One tap turned forty-five days of silence into a twenty-eight minute catch-up full of laughter.",
	story_selam_cta: "Keep real friendships alive with gentle reconnect reminders. Download Call Analyzer Ethiopia.",
	story_holiday_calendar: "Check upcoming Ethiopian holidays effortlessly on the built-in dual Ethiopian and Gregorian calendar.",
	story_holiday_detail: "Tap Tahsas 29 to view Genna details and everyone in your circle you want to greet.",
	story_holiday_wishes: "Send heartfelt Amharic holiday wishes to family and friends over Telegram or SMS in one tap.",
	story_holiday_cta: "Ethiopian calendar and holiday wishes together in one app. Download Call Analyzer Ethiopia."
};
// src/lib/promoAudio.ts
var ADDIS_LANGUAGES = [
	{
		code: "am",
		label: "Amharic",
		nativeLabel: "አማርኛ"
	},
	{
		code: "om",
		label: "Afaan Oromo",
		nativeLabel: "Afaan Oromoo"
	},
	{
		code: "ti",
		label: "Tigrinya",
		nativeLabel: "ትግርኛ"
	},
	{
		code: "sw",
		label: "Swahili",
		nativeLabel: "Kiswahili"
	},
	{
		code: "ha",
		label: "Hausa",
		nativeLabel: "Hausa"
	},
	{
		code: "sid",
		label: "Sidama",
		nativeLabel: "Sidaamu Afoo"
	},
	{
		code: "wal",
		label: "Wolaytta",
		nativeLabel: "Wolayttatto"
	}
];
var PROMO_MUSIC_PRESETS = [
	{
		id: "none",
		label: "No Music",
		hint: "Silent or narration only"
	},
	{
		id: "ethio-groove",
		label: "Ethio Groove",
		hint: "Warm pentatonic keys · 104 BPM"
	},
	{
		id: "upbeat-tech",
		label: "Upbeat Tech",
		hint: "Crisp startup pulse · 118 BPM"
	},
	{
		id: "calm-lofi",
		label: "Calm Lo-Fi",
		hint: "Soft warm chords · 86 BPM"
	}
];
var AMHARIC_SCENE_LINES = {
	hook: "እያንዳንዱን ጥሪ እና ወጪ፣ በግልጽ ይቆጣጠሩ! ኮል አናላይዘር ኢትዮጵያ።",
	tariffs: "የኢትዮ ቴሌኮም እና የሳፋሪኮም ሲሞችዎን፣ የጥሪ ጊዜና የብር ወጪ በአንድ ቦታ ይከታተሉ።",
	topCallers: "በብዛት የሚደውሉልዎትን እና የሚያናግሯቸውን ሰዎች፣ በቀላሉ ይለዩ።",
	trends: "የሳምንቱን እና የወሩን የጥሪ ጊዜ አዝማሚያ፣ በግልጽ ግራፍ ይመልከቱ።",
	ussd: "የኢትዮ ቴሌኮም እና ሳፋሪኮም፣ ዩ ኤስ ኤስ ዲ ኮዶችን በአንድ ንክኪ ይጠቀሙ!",
	hotlines: "የአደጋ ጊዜ ቁጥሮችን፣ ዘጠኝ መቶ ዘጠና አንድ እና ዘጠኝ መቶ ሰባትን በፍጥነት ያግኙ!",
	streaks: "የዕለት ተዕለት የጥሪ ልምድዎን እና ስኬቶችዎን፣ በደስታ ይከታተሉ።",
	calendar: "የኢትዮጵያ ካላንደር እና ዋና ዋና በዓላትን፣ ሁልጊዜ ያስታውሱ።",
	birthdayWish: "ለቤተሰብ እና ለጓደኞች፣ የልደት እና የበዓል መልካም ምኞት በአማርኛ ይላኩ!",
	missedReminders: "ያመለጡ ጥሪዎችን እና ረጅም ጊዜ ያላገኟቸውን ወዳጆች፣ እንዳይረሱ ያስታውስዎታል።",
	reports: "የጥሪ ሪፖርትዎን፣ በፒ ዲ ኤፍ እና በሲ ኤስ ቪ በቀላሉ ያውርዱ።",
	profileSetup: "ስምዎን፣ ስልክዎን፣ አጭር ባዮ እና አቫታር በቅጽበት ያስቀምጡ — ከአምስት ደቂቃ በኋላ በራሱ በጣት አሻራ ወይም ፒን ይቆለፋል።",
	savedContacts: "በSaved Contacts ላይ Wish፣ Schedule እና Details ከፊት ይገኛሉ — Compact ወይም Labeled መልክ በራስዎ ይምረጡ።",
	privacy: "መረጃዎ ሙሉ በሙሉ በስልክዎ ላይ በሚስጥር ይቀመጣል። አሁኑኑ ይጫኑት!",
	...AMHARIC_STORY_SCENE_LINES,
	...AMHARIC_SHOTCRAFT_SCENE_LINES,
	...AMHARIC_EXPLAINER_SCENE_LINES
};
var ENGLISH_SCENE_LINES = {
	hook: "Understand every call and every Birr spent with Call Analyzer Ethiopia.",
	tariffs: "Track Ethio Telecom and Safaricom talk time, airtime spend, and voice bundles in one view.",
	topCallers: "See your most frequent callers and longest conversations at a glance.",
	trends: "Explore daily and weekly talk-time trends with clear interactive charts.",
	ussd: "Launch Ethio Telecom and Safaricom USSD balance and package codes in one tap.",
	hotlines: "Access Ethiopian emergency hotlines like 991 and 907 instantly when it matters.",
	streaks: "Stay consistent with calling streaks and relationship milestones.",
	calendar: "Keep Ethiopian calendar dates and upcoming holidays right beside your calls.",
	birthdayWish: "Send warm Amharic or English birthday and holiday wishes in seconds.",
	missedReminders: "Never miss a callback or forget to reconnect with quiet contacts.",
	reports: "Export clean PDF statements, CSV files, and private backups anytime.",
	profileSetup: "Set up your username, phone, short bio, and avatar with instant saving and automatic 5-minute Fingerprint or PIN app lock.",
	savedContacts: "Access Wish, Schedule, and Details right up front on Saved Contacts — switch between Compact icons or Labeled buttons anytime.",
	privacy: "Your call logs and contacts stay strictly on your device. Download today.",
	...ENGLISH_STORY_SCENE_LINES,
	...ENGLISH_SHOTCRAFT_SCENE_LINES,
	...ENGLISH_EXPLAINER_SCENE_LINES
};
var ELEVENLABS_MODELS = [{
	id: "eleven_flash_v2_5",
	label: "Flash v2.5 (2× Quota)",
	hint: "Fast, natural & stretches free credits 2×"
}, {
	id: "eleven_multilingual_v2",
	label: "Multilingual v2 (Rich)",
	hint: "Cinema-grade emotional narration"
}];
var ELEVENLABS_FALLBACK_VOICES = [
	{
		id: "EXAVITQu4vr4xnSDxMaL",
		name: "Sarah",
		tone: "Warm & reassuring female"
	},
	{
		id: "JBFqnCBsd6RMkjVDRZzb",
		name: "George",
		tone: "Warm storyteller British male"
	},
	{
		id: "FGY2WhTYpPnrIDTdsKH5",
		name: "Laura",
		tone: "Upbeat & friendly female"
	},
	{
		id: "IKne3meq5aSn9XLyUdCD",
		name: "Charlie",
		tone: "Natural conversational male"
	},
	{
		id: "cgSgspJ2msm6clMCkdW9",
		name: "Jessica",
		tone: "Expressive & bright female"
	},
	{
		id: "iP95p4xoKVk53GoZ742B",
		name: "Chris",
		tone: "Casual & relatable male"
	},
	{
		id: "9BWtsMINqrJLrRacOk9x",
		name: "Aria",
		tone: "Expressive social-media female"
	},
	{
		id: "nPczCjzI2devNBz1zQrb",
		name: "Brian",
		tone: "Deep & calm narrator male"
	}
];
var EASYVOICE_VOICES = [
	{
		id: "af_aoede",
		name: "Aoede",
		tone: "Warm US female · Free default"
	},
	{
		id: "am_adam",
		name: "Adam",
		tone: "Confident US male"
	},
	{
		id: "af_bella",
		name: "Bella",
		tone: "Expressive US female"
	},
	{
		id: "am_michael",
		name: "Michael",
		tone: "Warm US male"
	},
	{
		id: "af_heart",
		name: "Heart",
		tone: "Friendly US female"
	},
	{
		id: "am_echo",
		name: "Echo",
		tone: "Lively US male"
	},
	{
		id: "af_nova",
		name: "Nova",
		tone: "Bright US female"
	},
	{
		id: "af_sarah",
		name: "Sarah",
		tone: "Clear US female"
	},
	{
		id: "bf_emma",
		name: "Emma",
		tone: "Crisp UK female"
	},
	{
		id: "bm_george",
		name: "George",
		tone: "Storyteller UK male"
	}
];
var EASYVOICE_SPEEDS = [
	{
		id: "0.9",
		value: .9,
		label: "Calm (0.9×)",
		hint: "Relaxed storytelling pace"
	},
	{
		id: "1.0",
		value: 1,
		label: "Natural (1.0×)",
		hint: "Balanced conversational rhythm"
	},
	{
		id: "1.1",
		value: 1.1,
		label: "Upbeat (1.1×)",
		hint: "Punchy promo tempo"
	},
	{
		id: "1.2",
		value: 1.2,
		label: "Fast Promo (1.2×)",
		hint: "High-energy Reels & Shorts"
	}
];
var ENGLISH_VOICES = [
	{
		id: "Kore",
		name: "Kore",
		tone: "Warm & expressive female"
	},
	{
		id: "Puck",
		name: "Puck",
		tone: "Lively & friendly male"
	},
	{
		id: "Zephyr",
		name: "Zephyr",
		tone: "Bright & crisp female"
	},
	{
		id: "Fenrir",
		name: "Fenrir",
		tone: "Deep & bold male"
	},
	{
		id: "Charon",
		name: "Charon",
		tone: "Calm storyteller male"
	}
];
var ENGLISH_NARRATION_STYLES = [
	{
		id: "conversational",
		label: "Interactive Story",
		hint: "Natural dialogue & reactions"
	},
	{
		id: "energetic",
		label: "Energetic Promo",
		hint: "Upbeat & punchy launch vibe"
	},
	{
		id: "dramatic",
		label: "Dramatic & Urgent",
		hint: "Cinematic tension & relief"
	},
	{
		id: "warm",
		label: "Warm & Friendly",
		hint: "Heartfelt personal moments"
	},
	{
		id: "clear",
		label: "Studio Narrator",
		hint: "Crisp product walkthrough"
	}
];
var ENGLISH_INTERACTIVE_DUO_LINES = {
	hook: "Host: Ever wonder where all your talk time and airtime go every month? || CoHost: |yeah| Call Analyzer Ethiopia shows every call and every Birr in one clean view.",
	tariffs: "Host: Running both Ethio Telecom and Safaricom SIMs? || CoHost: |mhm| Track SIM 1 and SIM 2 minutes, voice bundles, and exact Birr spend side by side.",
	topCallers: "Host: Want to know who actually fills up your phone day? || CoHost: Instant rankings reveal your top callers and longest conversations at a glance.",
	trends: "Host: Instead of guessing, look at your real calling rhythm. || CoHost: |yeah| Interactive daily and weekly charts spot every peak automatically.",
	ussd: "Host: No more memorizing *804# or *704# USSD codes! || CoHost: <laugh> Seriously, one tap launches Ethio Telecom and Safaricom balance and package menus.",
	hotlines: "Host: What if there is an emergency and zero mobile data? || CoHost: Police 991, Ambulance 907, and Fire 939 are ready completely offline in one tap.",
	streaks: "Host: Staying close with family actually feels rewarding here. || CoHost: |yeah| Build daily calling streaks and unlock relationship milestones naturally.",
	calendar: "Host: Ethiopian calendar dates sit right beside your call history. || CoHost: From Enkutatash to Genna and Pagume — zero manual date math needed.",
	birthdayWish: "Host: Never miss a friend’s birthday again! || CoHost: Get an 8 AM alert and send a heartfelt Amharic or English wish in seconds.",
	missedReminders: "Host: Missed an important call or let a close friend go quiet? || CoHost: Smart callback reminders and Quiet Contacts gently nudge you at the right time.",
	reports: "Host: Need a clean call statement for work or personal backup? || CoHost: Export polished PDF reports, CSV spreadsheets, and private JSON backups anytime.",
	profileSetup: "Host: Setting up your profile and security is now effortless! || CoHost: |yeah| Add your name, phone, bio, and avatar with instant saving — plus automatic 5-minute Fingerprint or PIN lock.",
	savedContacts: "Host: Saved Contacts just got cleaner and faster too. || CoHost: |mhm| Wish, Schedule, and Details sit right up front, and you can switch between Compact icons or Labeled buttons in Appearance.",
	privacy: "Host: Best part? Every single call log stays strictly private on your phone. || CoHost: Zero cloud tracking — download Call Analyzer Ethiopia today!",
	story_interview_call: "Host: Monday at 2:15 PM — Ethio Tech HR just called to invite you for next Tuesday’s job interview! || CoHost: <gasp> Huge moment! With a crazy week ahead, how do you make sure you don’t forget?",
	story_interview_schedule: "Host: Right after hanging up, tap Schedule once inside Call Analyzer. || CoHost: |mhm| Pick next Tuesday at 10 AM, add a quick note, and lock a 15-minute early reminder.",
	story_interview_saved: "Host: Next Tuesday at 9:45 AM — your reminder pops right up! || CoHost: |yeah| One tap to dial in calm and prepared. That reminder literally saved the interview!",
	story_interview_cta: "Host: Never let a busy week cost you a career-changing callback. || CoHost: Download Call Analyzer Ethiopia and stay ready for every big moment.",
	story_birthday_alert: "Host: Imagine waking up at 8 AM and your phone gently reminds you — it’s Dawit’s birthday today! || CoHost: <laugh> What a lifesaver! Usually I remember at midnight when it’s way too late.",
	story_birthday_compose: "Host: Tap Send Wish and a warm Amharic Melkam Lidet message is ready to personalize. || CoHost: |yeah| Straight to Telegram or SMS in literally two seconds.",
	story_birthday_sent: "Host: Delivered — and Dawit replies right away with a huge smile! || CoHost: Plus your Birthday Greeter streak climbs up. Real friendships stay strong like that.",
	story_birthday_cta: "Host: Be the friend who always remembers the days that matter. || CoHost: Try Call Analyzer Ethiopia — birthdays and one-tap wishes built right in.",
	story_emergency_panic: "Host: 11:18 PM, someone urgently needs an ambulance, and there’s zero internet. || CoHost: <gasp> In that moment, searching contacts or guessing numbers wastes precious seconds.",
	story_emergency_dial: "Host: Open Call Analyzer — Ethiopia’s emergency directory works completely offline. || CoHost: |yeah| Police 991, Ambulance 907, Fire 939 — right under your thumb.",
	story_emergency_connected: "Host: One tap on 907 dials immediately, and help is dispatched in seconds. || CoHost: Having that speed ready when every second counts is truly priceless.",
	story_emergency_cta: "Host: Keep offline Ethiopian emergency hotlines one tap away on your phone. || CoHost: Call Analyzer Ethiopia — ready whenever you need it most.",
	story_selam_quiet: "Host: Selam and her university friend Meron used to talk every couple of weeks. || CoHost: |mhm| Then life got busy, and 45 quiet days slipped right past.",
	story_selam_insight: "Host: Call Analyzer’s Quiet Contacts spots it — Meron is way past their usual 14-day rhythm! || CoHost: |yeah| Just one tap on Call Meron Now brings them right back together.",
	story_selam_reconnect: "Host: Before they know it, they’re laughing through a 28-minute catch-up! || CoHost: <laugh> And Selam hits her weekly reconnect goal too. You love to see it!",
	story_selam_cta: "Host: Don’t let busy weeks quietly fade your favorite friendships. || CoHost: Let Call Analyzer Ethiopia remind you who’s gone quiet.",
	story_holiday_calendar: "Host: Wondering when Genna lands this year? Open the 13-month Ethiopian calendar right inside the app. || CoHost: |yeah| Tahsas 29 right beside January 7 — zero date conversion guesswork!",
	story_holiday_detail: "Host: Tap the holiday and see your family and close friends ready to greet. || CoHost: No endless scrolling through contacts one by one.",
	story_holiday_wishes: "Host: Pick a warm Amharic Genna greeting and send it out in one tap. || CoHost: <laugh> Five loved ones greeted before morning buna is even ready!",
	story_holiday_cta: "Host: Celebrate Enkutatash, Meskel, Genna, and Fasika right on time. || CoHost: Call Analyzer Ethiopia — crafted for every Ethiopian holiday."
};
function buildInteractiveEnglishSceneScripts(sceneIds, mode) {
	const result = {};
	for (const id of sceneIds) if (mode === "duo") result[id] = ENGLISH_INTERACTIVE_DUO_LINES[id] ?? `Host: ${ENGLISH_SCENE_LINES[id] ?? "Discover Call Analyzer Ethiopia."} || CoHost: |yeah| Simple, fast, and built for everyday Ethiopian mobile life.`;
	else result[id] = ENGLISH_SCENE_LINES[id] ?? "Discover Call Analyzer Ethiopia.";
	return result;
}
var PROMO_SCENE_VOICE_LEAD_IN_SEC = .2;
var PROMO_SCENE_VOICE_TAIL_PAD_SEC = .32;
var PROMO_MIN_SYNCED_SCENE_SEC = 2.6;
var PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC = .25;
var PROMO_CONTINUOUS_VOICE_TAIL_PAD_SEC = .4;
function buildAutoPromoScript(sceneIds, lang) {
	const dict = lang === "am" ? AMHARIC_SCENE_LINES : ENGLISH_SCENE_LINES;
	return sceneIds.map((id) => dict[id]).filter((line) => Boolean(line)).join("\n");
}
function parseSceneScriptLines(rawText, sceneIds) {
	if (sceneIds.length === 0) return null;
	const lines = rawText.split(/\r?\n/).map((line) => line.replace(/^\s*(?:\d{1,2}[.)]\s*|[-•]\s*)/, "").trim()).filter(Boolean);
	if (lines.length !== sceneIds.length) return null;
	return lines;
}
function computeSyncedSceneDuration(clipDurationSec) {
	const raw = clipDurationSec + PROMO_SCENE_VOICE_LEAD_IN_SEC + PROMO_SCENE_VOICE_TAIL_PAD_SEC;
	return Math.max(PROMO_MIN_SYNCED_SCENE_SEC, Number(raw.toFixed(2)));
}
/**
* Removes dead leading and trailing silence from generated TTS clips while keeping a
* soft margin so word attacks and endings never clip.
*/
function trimAudioBufferSilence(buffer, threshold = .008, marginSec = .04) {
	const numChannels = buffer.numberOfChannels;
	const totalSamples = buffer.length;
	const sampleRate = buffer.sampleRate;
	if (numChannels === 0 || totalSamples === 0 || sampleRate <= 0) return buffer;
	const channelArrays = [];
	for (let ch = 0; ch < numChannels; ch += 1) channelArrays.push(buffer.getChannelData(ch));
	let firstActive = -1;
	let lastActive = -1;
	for (let i = 0; i < totalSamples; i += 1) {
		let peak = 0;
		for (let ch = 0; ch < numChannels; ch += 1) {
			const v = Math.abs(channelArrays[ch][i]);
			if (v > peak) peak = v;
		}
		if (peak >= threshold) {
			if (firstActive === -1) firstActive = i;
			lastActive = i;
		}
	}
	if (firstActive === -1 || lastActive <= firstActive) return buffer;
	const marginSamples = Math.floor(sampleRate * marginSec);
	const start = Math.max(0, firstActive - marginSamples);
	const end = Math.min(totalSamples, lastActive + marginSamples + 1);
	const trimmedLen = end - start;
	if (trimmedLen >= totalSamples - Math.floor(sampleRate * .06) || trimmedLen < Math.floor(sampleRate * .15)) return buffer;
	const AudioBufCtor = typeof AudioBuffer !== "undefined" ? AudioBuffer : null;
	if (!AudioBufCtor) return buffer;
	try {
		const out = new AudioBufCtor({
			length: trimmedLen,
			numberOfChannels: numChannels,
			sampleRate
		});
		for (let ch = 0; ch < numChannels; ch += 1) out.getChannelData(ch).set(channelArrays[ch].subarray(start, end));
		return out;
	} catch {
		return buffer;
	}
}
async function renderScheduledNarrationTrack(clips, totalDurationSec, sampleRate = 44100) {
	if (clips.length === 0) throw new Error("No narration clips to render.");
	const numChannels = Math.min(2, Math.max(1, ...clips.map((c) => c.buffer.numberOfChannels)));
	const maxClipEnd = clips.reduce((acc, c) => Math.max(acc, c.startSec + c.buffer.duration), 0);
	const safeDuration = Math.max(.5, totalDurationSec, maxClipEnd + .05);
	const totalFrames = Math.max(1, Math.ceil(safeDuration * sampleRate));
	const offline = new OfflineAudioContext(numChannels, totalFrames, sampleRate);
	for (const clip of clips) {
		const src = offline.createBufferSource();
		src.buffer = clip.buffer;
		src.connect(offline.destination);
		src.start(Math.max(0, clip.startSec));
	}
	return offline.startRendering();
}
async function decodeAudioBlobToBuffer(blob) {
	const AudioCtx = window.AudioContext || window.webkitAudioContext;
	if (!AudioCtx) throw new Error("Web Audio API is not supported in this browser.");
	const arrayBuffer = await blob.arrayBuffer();
	const ctx = new AudioCtx();
	try {
		return await ctx.decodeAudioData(arrayBuffer.slice(0));
	} finally {
		await ctx.close().catch(() => void 0);
	}
}
function splitScriptIntoTtsChunks(rawText, maxChars = 200) {
	const cleaned = rawText.replace(/\s+/g, " ").trim();
	if (!cleaned) return [];
	if (cleaned.length <= maxChars) return [cleaned];
	const sentences = cleaned.split(/(?<=[።.!?])\s+/).map((s) => s.trim()).filter(Boolean);
	const pieces = [];
	for (const sentence of sentences) {
		if (sentence.length <= maxChars) {
			pieces.push(sentence);
			continue;
		}
		const clauses = sentence.split(/(?<=[፣,;:])\s+/).filter(Boolean);
		for (const clause of clauses) {
			if (clause.length <= maxChars) {
				pieces.push(clause);
				continue;
			}
			let current = "";
			for (const word of clause.split(/\s+/)) {
				if (!word) continue;
				if (current && current.length + 1 + word.length > maxChars) {
					pieces.push(current);
					current = word;
				} else current = current ? `${current} ${word}` : word;
			}
			if (current) pieces.push(current);
		}
	}
	const chunks = [];
	let buffer = "";
	for (const piece of pieces) if (!buffer) buffer = piece;
	else if (buffer.length + 1 + piece.length <= maxChars) buffer = `${buffer} ${piece}`;
	else {
		chunks.push(buffer);
		buffer = piece;
	}
	if (buffer) chunks.push(buffer);
	return chunks;
}
async function concatAudioBuffers(buffers, pauseSec = .16) {
	if (buffers.length === 0) throw new Error("No audio buffers to combine.");
	if (buffers.length === 1) return buffers[0];
	const sampleRate = buffers[0].sampleRate || 44100;
	const numChannels = Math.min(2, Math.max(1, ...buffers.map((b) => b.numberOfChannels)));
	const totalDuration = buffers.reduce((acc, b) => acc + b.duration, 0) + pauseSec * (buffers.length - 1);
	const totalFrames = Math.max(1, Math.ceil(totalDuration * sampleRate));
	const offline = new OfflineAudioContext(numChannels, totalFrames, sampleRate);
	let cursor = 0;
	for (const buf of buffers) {
		const src = offline.createBufferSource();
		src.buffer = buf;
		src.connect(offline.destination);
		src.start(cursor);
		cursor += buf.duration + pauseSec;
	}
	return offline.startRendering();
}
function audioBufferToWavBlob(buffer) {
	const numChannels = Math.min(2, Math.max(1, buffer.numberOfChannels));
	const sampleRate = buffer.sampleRate;
	const numFrames = buffer.length;
	const blockAlign = numChannels * 2;
	const dataSize = numFrames * blockAlign;
	const arrayBuffer = new ArrayBuffer(44 + dataSize);
	const view = new DataView(arrayBuffer);
	const writeStr = (offset, value) => {
		for (let i = 0; i < value.length; i += 1) view.setUint8(offset + i, value.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, numChannels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * blockAlign, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, 16, true);
	writeStr(36, "data");
	view.setUint32(40, dataSize, true);
	const channels = [];
	for (let ch = 0; ch < numChannels; ch += 1) channels.push(buffer.getChannelData(ch));
	let offset = 44;
	for (let i = 0; i < numFrames; i += 1) for (let ch = 0; ch < numChannels; ch += 1) {
		const sample = Math.max(-1, Math.min(1, channels[ch][i] ?? 0));
		view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
		offset += 2;
	}
	return new Blob([arrayBuffer], { type: "audio/wav" });
}
function schedulePluck(ctx, dest, freq, time, duration, gainAmount, type = "triangle") {
	const osc = ctx.createOscillator();
	const filter = ctx.createBiquadFilter();
	const env = ctx.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, time);
	filter.type = "lowpass";
	filter.frequency.setValueAtTime(Math.min(4800, freq * 5.2), time);
	filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.4), time + duration);
	env.gain.setValueAtTime(1e-4, time);
	env.gain.linearRampToValueAtTime(gainAmount, time + .012);
	env.gain.exponentialRampToValueAtTime(1e-4, time + duration);
	osc.connect(filter);
	filter.connect(env);
	env.connect(dest);
	osc.start(time);
	osc.stop(time + duration + .02);
}
function scheduleSoftKick(ctx, dest, time, level) {
	const osc = ctx.createOscillator();
	const env = ctx.createGain();
	osc.type = "sine";
	osc.frequency.setValueAtTime(128, time);
	osc.frequency.exponentialRampToValueAtTime(44, time + .13);
	env.gain.setValueAtTime(1e-4, time);
	env.gain.linearRampToValueAtTime(level, time + .006);
	env.gain.exponentialRampToValueAtTime(1e-4, time + .17);
	osc.connect(env);
	env.connect(dest);
	osc.start(time);
	osc.stop(time + .19);
}
function scheduleShaker(ctx, dest, noiseBuffer, time, level) {
	const src = ctx.createBufferSource();
	src.buffer = noiseBuffer;
	const hp = ctx.createBiquadFilter();
	hp.type = "highpass";
	hp.frequency.setValueAtTime(5500, time);
	const env = ctx.createGain();
	env.gain.setValueAtTime(1e-4, time);
	env.gain.linearRampToValueAtTime(level, time + .004);
	env.gain.exponentialRampToValueAtTime(1e-4, time + .055);
	src.connect(hp);
	hp.connect(env);
	env.connect(dest);
	src.start(time);
	src.stop(time + .065);
}
function createNoiseBuffer(ctx, sampleRate) {
	const len = Math.floor(sampleRate * .08);
	const buf = ctx.createBuffer(1, len, sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
	return buf;
}
async function synthesizeMusicBed(preset, durationSec, sampleRate = 48e3) {
	const safeDuration = Math.max(1, durationSec);
	const totalSamples = Math.ceil(safeDuration * sampleRate);
	const ctx = new OfflineAudioContext(2, totalSamples, sampleRate);
	const master = ctx.createGain();
	master.gain.setValueAtTime(.85, 0);
	master.connect(ctx.destination);
	const noiseBuf = createNoiseBuffer(ctx, sampleRate);
	if (preset === "ethio-groove") {
		const step = 60 / 104 / 2;
		const melody = [
			261.63,
			329.63,
			392,
			440,
			392,
			329.63,
			293.66,
			329.63,
			523.25,
			440,
			392,
			329.63,
			293.66,
			392,
			329.63,
			261.63
		];
		const bass = [
			130.81,
			130.81,
			98,
			98,
			110,
			110,
			146.83,
			98
		];
		const totalSteps = Math.ceil(safeDuration / step);
		for (let i = 0; i < totalSteps; i += 1) {
			const t = i * step;
			if (t >= safeDuration) break;
			const melFreq = melody[i % melody.length];
			if (i % 2 === 0 || i % 8 === 3 || i % 8 === 7) schedulePluck(ctx, master, melFreq, t, step * 1.9, .14, "triangle");
			if (i % 4 === 0) {
				const bFreq = bass[Math.floor(i / 4) % bass.length];
				schedulePluck(ctx, master, bFreq, t, step * 3.6, .18, "sine");
			}
			if (i % 4 === 0 || i % 8 === 6) scheduleSoftKick(ctx, master, t, .2);
			if (i % 2 === 1) scheduleShaker(ctx, master, noiseBuf, t, .045);
		}
	} else if (preset === "upbeat-tech") {
		const step = 60 / 118 / 2;
		const chords = [
			[
				261.63,
				329.63,
				392
			],
			[
				220,
				261.63,
				329.63
			],
			[
				174.61,
				220,
				261.63
			],
			[
				196,
				246.94,
				293.66
			]
		];
		const arpOrder = [
			0,
			1,
			2,
			1,
			2,
			0,
			1,
			2
		];
		const totalSteps = Math.ceil(safeDuration / step);
		for (let i = 0; i < totalSteps; i += 1) {
			const t = i * step;
			if (t >= safeDuration) break;
			const chord = chords[Math.floor(i / 8) % chords.length];
			schedulePluck(ctx, master, chord[arpOrder[i % arpOrder.length]] * (i % 8 === 6 ? 2 : 1), t, step * 1.4, .11, "triangle");
			if (i % 8 === 0) for (const f of chord) schedulePluck(ctx, master, f * .5, t, step * 7.5, .06, "sine");
			if (i % 4 === 0) scheduleSoftKick(ctx, master, t, .22);
			if (i % 2 === 1) scheduleShaker(ctx, master, noiseBuf, t, .05);
		}
	} else {
		const beat = 60 / 86;
		const chords = [
			[
				220,
				261.63,
				329.63,
				392
			],
			[
				174.61,
				220,
				261.63,
				329.63
			],
			[
				196,
				246.94,
				293.66,
				392
			],
			[
				164.81,
				196,
				246.94,
				293.66
			]
		];
		const totalBeats = Math.ceil(safeDuration / beat);
		for (let b = 0; b < totalBeats; b += 1) {
			const t = b * beat;
			if (t >= safeDuration) break;
			if (b % 4 === 0) chords[Math.floor(b / 4) % chords.length].forEach((f, idx) => {
				schedulePluck(ctx, master, f, t + idx * .025, beat * 3.8, .075, "sine");
			});
			if (b % 2 === 0) scheduleSoftKick(ctx, master, t, .14);
			else scheduleShaker(ctx, master, noiseBuf, t, .03);
		}
	}
	return ctx.startRendering();
}
var CC0_SFX_URLS = {
	tap: "/sfx/promo/click.ogg",
	tick: "/sfx/promo/tick.ogg",
	smsPop: "/sfx/promo/pop.ogg",
	whoosh: "/sfx/promo/whoosh.ogg",
	impact: "/sfx/promo/impact.ogg",
	riser: "/sfx/promo/riser.ogg",
	chime: "/sfx/promo/ding.ogg",
	success: "/sfx/promo/success.ogg",
	alert: "/sfx/promo/alert.ogg",
	typing: "/sfx/promo/typing.ogg"
};
var CC0_SFX_DEFAULT_GAIN = {
	tap: .24,
	tick: .2,
	smsPop: .26,
	whoosh: .24,
	impact: .34,
	riser: .22,
	chime: .26,
	success: .28,
	alert: .22,
	typing: .2
};
var SOUND_CN_PROMO_FALLBACK = {
	tap: "tap",
	tick: "tick",
	smsPop: "pop",
	chime: "chime",
	success: "success",
	alert: "warning"
};
var cc0SfxCachePromise = null;
var cc0SfxCacheRate = 0;
async function preloadPromoSfxSamples(sampleRate = 48e3) {
	if (typeof window === "undefined" || typeof OfflineAudioContext === "undefined") return {};
	if (cc0SfxCachePromise && cc0SfxCacheRate === sampleRate) return cc0SfxCachePromise;
	cc0SfxCacheRate = sampleRate;
	cc0SfxCachePromise = (async () => {
		const decodeCtx = new OfflineAudioContext(1, Math.max(1, Math.floor(sampleRate * .1)), sampleRate);
		const out = {};
		const entries = Object.entries(CC0_SFX_URLS);
		await Promise.all(entries.map(async ([kind, url]) => {
			if (typeof fetch === "function") try {
				const resp = await fetch(url);
				if (resp.ok) {
					const arr = await resp.arrayBuffer();
					const decoded = await decodeCtx.decodeAudioData(arr.slice(0));
					if (decoded && decoded.length > 0) {
						out[kind] = decoded;
						return;
					}
				}
			} catch {}
			const soundCnKind = SOUND_CN_PROMO_FALLBACK[kind];
			if (soundCnKind) {
				const mp3Buf = await decodeSoundCnToOfflineBuffer(decodeCtx, soundCnKind);
				if (mp3Buf) out[kind] = mp3Buf;
			}
		}));
		return out;
	})();
	return cc0SfxCachePromise;
}
function scheduleUiSfxCue(ctx, dest, timeSec, kind, gainScale = 1, cc0Samples) {
	const safeScale = Math.max(.05, Math.min(1.2, gainScale));
	const sampleBuf = cc0Samples?.[kind];
	if (sampleBuf) {
		let peak = 0;
		const ch0 = sampleBuf.getChannelData(0);
		for (let i = 0; i < ch0.length; i += 4) {
			const v = Math.abs(ch0[i]);
			if (v > peak) peak = v;
		}
		const normFactor = peak > .01 ? 1 / peak : 1;
		const baseTarget = CC0_SFX_DEFAULT_GAIN[kind] ?? .24;
		const src = ctx.createBufferSource();
		src.buffer = sampleBuf;
		const g = ctx.createGain();
		g.gain.setValueAtTime(Math.min(.9, baseTarget * safeScale * normFactor), timeSec);
		src.connect(g);
		g.connect(dest);
		src.start(timeSec);
		return;
	}
	if (kind === "tick") {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(2400, timeSec);
		osc.frequency.exponentialRampToValueAtTime(920, timeSec + .018);
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.13 * safeScale, timeSec + .002);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .025);
		osc.connect(gain);
		gain.connect(dest);
		osc.start(timeSec);
		osc.stop(timeSec + .03);
		return;
	}
	if (kind === "riser") {
		const dur = .6;
		const bufLen = Math.max(1, Math.floor(ctx.sampleRate * dur));
		const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
		const ch = noiseBuf.getChannelData(0);
		let seed = 4242;
		for (let i = 0; i < bufLen; i++) {
			seed = seed * 16807 % 2147483647;
			ch[i] = seed / 1073741823.5 - 1;
		}
		const src = ctx.createBufferSource();
		src.buffer = noiseBuf;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(240, timeSec);
		filter.frequency.exponentialRampToValueAtTime(2200, timeSec + dur);
		filter.Q.setValueAtTime(2.2, timeSec);
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.exponentialRampToValueAtTime(.16 * safeScale, timeSec + dur * .9);
		gain.gain.linearRampToValueAtTime(1e-4, timeSec + dur);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(dest);
		src.start(timeSec);
		return;
	}
	if (kind === "typing") {
		for (let k = 0; k < 5; k++) {
			const t = timeSec + k * .095;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(1600 + k % 3 * 260, t);
			osc.frequency.exponentialRampToValueAtTime(480, t + .022);
			gain.gain.setValueAtTime(1e-4, t);
			gain.gain.linearRampToValueAtTime(.11 * safeScale, t + .002);
			gain.gain.exponentialRampToValueAtTime(1e-4, t + .028);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(t);
			osc.stop(t + .032);
		}
		return;
	}
	if (kind === "tap") {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(1850, timeSec);
		osc.frequency.exponentialRampToValueAtTime(520, timeSec + .032);
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.16 * safeScale, timeSec + .003);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .042);
		osc.connect(gain);
		gain.connect(dest);
		osc.start(timeSec);
		osc.stop(timeSec + .05);
		return;
	}
	if (kind === "vibrate") {
		for (const offset of [0, .16]) {
			const start = timeSec + offset;
			const osc1 = ctx.createOscillator();
			const osc2 = ctx.createOscillator();
			const filter = ctx.createBiquadFilter();
			const gain = ctx.createGain();
			osc1.type = "sawtooth";
			osc2.type = "triangle";
			osc1.frequency.setValueAtTime(142, start);
			osc2.frequency.setValueAtTime(284, start);
			filter.type = "lowpass";
			filter.frequency.setValueAtTime(360, start);
			gain.gain.setValueAtTime(1e-4, start);
			gain.gain.linearRampToValueAtTime(.11 * safeScale, start + .012);
			gain.gain.setValueAtTime(.1 * safeScale, start + .095);
			gain.gain.exponentialRampToValueAtTime(1e-4, start + .125);
			osc1.connect(filter);
			osc2.connect(filter);
			filter.connect(gain);
			gain.connect(dest);
			osc1.start(start);
			osc2.start(start);
			osc1.stop(start + .135);
			osc2.stop(start + .135);
		}
		return;
	}
	if (kind === "dtmf") {
		const pairs = [
			[697, 1209],
			[770, 1336],
			[852, 1477],
			[941, 1336]
		];
		const [lowF, highF] = pairs[Math.floor(timeSec * 10) % pairs.length];
		for (const freq of [lowF, highF]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, timeSec);
			gain.gain.setValueAtTime(1e-4, timeSec);
			gain.gain.linearRampToValueAtTime(.085 * safeScale, timeSec + .006);
			gain.gain.setValueAtTime(.08 * safeScale, timeSec + .062);
			gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .085);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(timeSec);
			osc.stop(timeSec + .095);
		}
		return;
	}
	if (kind === "callConnect") {
		for (const n of [{
			freq: 523.25,
			offset: 0,
			dur: .09
		}, {
			freq: 783.99,
			offset: .075,
			dur: .19
		}]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(n.freq, timeSec + n.offset);
			gain.gain.setValueAtTime(1e-4, timeSec + n.offset);
			gain.gain.linearRampToValueAtTime(.13 * safeScale, timeSec + n.offset + .008);
			gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + n.offset + n.dur);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(timeSec + n.offset);
			osc.stop(timeSec + n.offset + n.dur + .02);
		}
		return;
	}
	if (kind === "smsPop") {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(360, timeSec);
		osc.frequency.exponentialRampToValueAtTime(980, timeSec + .065);
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.17 * safeScale, timeSec + .008);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .14);
		osc.connect(gain);
		gain.connect(dest);
		osc.start(timeSec);
		osc.stop(timeSec + .16);
		return;
	}
	if (kind === "cameraShutter") {
		const bufLen = Math.max(1, Math.floor(ctx.sampleRate * .07));
		const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
		const ch = noiseBuf.getChannelData(0);
		for (let i = 0; i < bufLen; i++) ch[i] = Math.sin(i * 12.9898) * 43758.5453 % 1;
		const src = ctx.createBufferSource();
		src.buffer = noiseBuf;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(2400, timeSec);
		filter.Q.setValueAtTime(1.4, timeSec);
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.18 * safeScale, timeSec + .005);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .065);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(dest);
		src.start(timeSec);
		return;
	}
	if (kind === "whoosh") {
		const dur = .28;
		const bufLen = Math.max(1, Math.floor(ctx.sampleRate * dur));
		const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
		const ch = noiseBuf.getChannelData(0);
		let seed = 1337;
		for (let i = 0; i < bufLen; i++) {
			seed = seed * 16807 % 2147483647;
			ch[i] = seed / 1073741823.5 - 1;
		}
		const src = ctx.createBufferSource();
		src.buffer = noiseBuf;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(280, timeSec);
		filter.frequency.exponentialRampToValueAtTime(1650, timeSec + dur * .65);
		filter.frequency.exponentialRampToValueAtTime(420, timeSec + dur);
		filter.Q.setValueAtTime(1.8, timeSec);
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.14 * safeScale, timeSec + dur * .45);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + dur);
		src.connect(filter);
		filter.connect(gain);
		gain.connect(dest);
		src.start(timeSec);
		return;
	}
	if (kind === "impact") {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(135, timeSec);
		osc.frequency.exponentialRampToValueAtTime(38, timeSec + .22);
		gain.gain.setValueAtTime(1e-4, timeSec);
		gain.gain.linearRampToValueAtTime(.24 * safeScale, timeSec + .008);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + .28);
		osc.connect(gain);
		gain.connect(dest);
		osc.start(timeSec);
		osc.stop(timeSec + .3);
		return;
	}
	if (kind === "chime") {
		for (const n of [{
			freq: 783.99,
			offset: 0,
			dur: .22
		}, {
			freq: 1046.5,
			offset: .09,
			dur: .34
		}]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(n.freq, timeSec + n.offset);
			gain.gain.setValueAtTime(1e-4, timeSec + n.offset);
			gain.gain.linearRampToValueAtTime(.14 * safeScale, timeSec + n.offset + .012);
			gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + n.offset + n.dur);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(timeSec + n.offset);
			osc.stop(timeSec + n.offset + n.dur + .02);
		}
		return;
	}
	if (kind === "ring") {
		for (const pOffset of [0, .24]) for (const freq of [659.25, 880]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, timeSec + pOffset);
			gain.gain.setValueAtTime(1e-4, timeSec + pOffset);
			gain.gain.linearRampToValueAtTime(.08 * safeScale, timeSec + pOffset + .015);
			gain.gain.setValueAtTime(.075 * safeScale, timeSec + pOffset + .12);
			gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + pOffset + .18);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(timeSec + pOffset);
			osc.stop(timeSec + pOffset + .2);
		}
		return;
	}
	if (kind === "alert") {
		for (const p of [{
			freq: 987.77,
			offset: 0
		}, {
			freq: 1174.66,
			offset: .13
		}]) {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(p.freq, timeSec + p.offset);
			gain.gain.setValueAtTime(1e-4, timeSec + p.offset);
			gain.gain.linearRampToValueAtTime(.11 * safeScale, timeSec + p.offset + .008);
			gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + p.offset + .14);
			osc.connect(gain);
			gain.connect(dest);
			osc.start(timeSec + p.offset);
			osc.stop(timeSec + p.offset + .16);
		}
		return;
	}
	for (const note of [
		{
			freq: 523.25,
			offset: 0,
			dur: .24
		},
		{
			freq: 659.25,
			offset: .065,
			dur: .26
		},
		{
			freq: 783.99,
			offset: .13,
			dur: .3
		},
		{
			freq: 1046.5,
			offset: .195,
			dur: .42
		}
	]) {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(note.freq, timeSec + note.offset);
		gain.gain.setValueAtTime(1e-4, timeSec + note.offset);
		gain.gain.linearRampToValueAtTime(.095 * safeScale, timeSec + note.offset + .012);
		gain.gain.exponentialRampToValueAtTime(1e-4, timeSec + note.offset + note.dur);
		osc.connect(gain);
		gain.connect(dest);
		osc.start(timeSec + note.offset);
		osc.stop(timeSec + note.offset + note.dur + .03);
	}
}
async function mixPromoAudioToBuffer(options) {
	const { durationSec, musicPreset, customMusicBuffer, musicVolume, narrationBuffer, scheduledNarrationClips, narrationVolume, autoDuck, sfxEvents, sfxVolume = .52, sampleRate = 48e3 } = options;
	const activeClips = scheduledNarrationClips && scheduledNarrationClips.length > 0 ? scheduledNarrationClips : null;
	const hasMusic = musicVolume > .005 && (musicPreset === "custom" ? Boolean(customMusicBuffer) : musicPreset !== "none");
	const hasNarration = narrationVolume > .005 && (Boolean(activeClips) || Boolean(narrationBuffer));
	const hasSfx = Boolean(sfxEvents && sfxEvents.length > 0 && sfxVolume > .005);
	if (!hasMusic && !hasNarration && !hasSfx) return null;
	const safeDuration = Math.max(.5, durationSec);
	const totalSamples = Math.ceil(safeDuration * sampleRate);
	let musicBuffer = null;
	if (hasMusic) {
		if (musicPreset === "custom") musicBuffer = customMusicBuffer;
		else if (musicPreset !== "none") musicBuffer = await synthesizeMusicBed(musicPreset, safeDuration, sampleRate);
	}
	const offline = new OfflineAudioContext(2, totalSamples, sampleRate);
	const narrationPlacements = activeClips ? activeClips : narrationBuffer ? [{
		startSec: PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC,
		buffer: narrationBuffer
	}] : [];
	if (musicBuffer && musicVolume > .005) {
		const musicGain = offline.createGain();
		const fadeIn = Math.min(.6, safeDuration * .15);
		const fadeOut = Math.min(1.2, safeDuration * .25);
		const baseGain = Math.max(1e-4, Math.min(1, musicVolume));
		musicGain.gain.setValueAtTime(1e-4, 0);
		musicGain.gain.linearRampToValueAtTime(baseGain, fadeIn);
		if (autoDuck && hasNarration && narrationPlacements.length > 0) {
			const winSec = .08;
			const duckedGain = Math.max(1e-4, baseGain * .28);
			const fadeOutStart = Math.max(fadeIn, safeDuration - fadeOut);
			for (let t = fadeIn; t < fadeOutStart; t += winSec) {
				let rms = 0;
				for (const item of narrationPlacements) {
					const localSec = t - item.startSec;
					if (localSec < 0 || localSec >= item.buffer.duration) continue;
					const ch0 = item.buffer.getChannelData(0);
					const winSamples = Math.max(1, Math.floor(item.buffer.sampleRate * winSec));
					const startIdx = Math.floor(localSec * item.buffer.sampleRate);
					const endIdx = Math.min(ch0.length, startIdx + winSamples);
					if (endIdx <= startIdx) continue;
					let sumSq = 0;
					for (let s = startIdx; s < endIdx; s += 1) sumSq += ch0[s] * ch0[s];
					const clipRms = Math.sqrt(sumSq / (endIdx - startIdx));
					if (clipRms > rms) rms = clipRms;
				}
				const target = rms > .018 ? duckedGain : baseGain;
				musicGain.gain.setTargetAtTime(target, t, .08);
			}
		}
		const fadeOutStart = Math.max(fadeIn, safeDuration - fadeOut);
		musicGain.gain.setValueAtTime(baseGain, fadeOutStart);
		musicGain.gain.linearRampToValueAtTime(1e-4, safeDuration);
		musicGain.connect(offline.destination);
		let offset = 0;
		const clipLen = Math.max(.25, musicBuffer.duration);
		while (offset < safeDuration) {
			const src = offline.createBufferSource();
			src.buffer = musicBuffer;
			src.connect(musicGain);
			src.start(offset);
			offset += clipLen;
		}
	}
	if (hasNarration && narrationPlacements.length > 0) {
		const narGain = offline.createGain();
		narGain.gain.setValueAtTime(Math.max(1e-4, Math.min(1.25, narrationVolume)), 0);
		narGain.connect(offline.destination);
		for (const item of narrationPlacements) {
			if (item.startSec >= safeDuration) continue;
			const src = offline.createBufferSource();
			src.buffer = item.buffer;
			src.connect(narGain);
			src.start(Math.max(0, item.startSec));
		}
	}
	let cc0Samples = {};
	if (hasSfx) cc0Samples = await preloadPromoSfxSamples(sampleRate);
	if (hasSfx && sfxEvents) {
		const sfxMaster = offline.createGain();
		const sfxLevel = Math.max(1e-4, Math.min(.85, sfxVolume * (hasNarration ? .68 : .92)));
		sfxMaster.gain.setValueAtTime(sfxLevel, 0);
		sfxMaster.connect(offline.destination);
		for (const ev of sfxEvents) {
			if (ev.timeSec < 0 || ev.timeSec >= safeDuration - .05) continue;
			scheduleUiSfxCue(offline, sfxMaster, ev.timeSec, ev.kind, ev.gain ?? 1, cc0Samples);
		}
	}
	return offline.startRendering();
}
async function findSupportedWebCodecsAudio(sampleRate = 48e3, numberOfChannels = 2) {
	if (typeof AudioEncoder === "undefined" || typeof AudioData === "undefined") return null;
	for (const cand of [{
		muxerCodec: "aac",
		codec: "mp4a.40.2",
		bitrate: 128e3
	}, {
		muxerCodec: "opus",
		codec: "opus",
		bitrate: 128e3
	}]) try {
		const cfg = {
			codec: cand.codec,
			sampleRate,
			numberOfChannels,
			bitrate: cand.bitrate
		};
		if ((await AudioEncoder.isConfigSupported(cfg)).supported) return {
			muxerCodec: cand.muxerCodec,
			encoderConfig: cfg
		};
	} catch {}
	return null;
}
async function encodeAudioBufferToMuxer(audioBuffer, audioConfig, onChunk) {
	let encoderError = null;
	const encoder = new AudioEncoder({
		output: (chunk, meta) => {
			onChunk(chunk, meta);
		},
		error: (err) => {
			encoderError = err instanceof Error ? err : new Error(String(err));
		}
	});
	encoder.configure(audioConfig.encoderConfig);
	const sampleRate = audioBuffer.sampleRate;
	const numChannels = Math.min(2, Math.max(1, audioBuffer.numberOfChannels));
	const totalFrames = audioBuffer.length;
	const chunkFrames = 4096;
	const left = audioBuffer.getChannelData(0);
	const right = numChannels > 1 ? audioBuffer.getChannelData(1) : left;
	try {
		for (let offset = 0; offset < totalFrames; offset += chunkFrames) {
			if (encoderError) throw encoderError;
			const frameCount = Math.min(chunkFrames, totalFrames - offset);
			const planar = new Float32Array(frameCount * numChannels);
			planar.set(left.subarray(offset, offset + frameCount), 0);
			if (numChannels > 1) planar.set(right.subarray(offset, offset + frameCount), frameCount);
			const audioData = new AudioData({
				format: "f32-planar",
				sampleRate,
				numberOfFrames: frameCount,
				numberOfChannels: numChannels,
				timestamp: Math.round(offset / sampleRate * 1e6),
				data: planar
			});
			try {
				encoder.encode(audioData);
			} finally {
				audioData.close();
			}
			if (encoder.encodeQueueSize > 16) await new Promise((r) => window.setTimeout(r, 4));
		}
		await encoder.flush();
		if (encoderError) throw encoderError;
	} finally {
		try {
			if (encoder.state !== "closed") encoder.close();
		} catch {}
	}
}
// src/components/PromoAudioPanel.tsx
function PromoAudioPanel({ disabled, embedded = false, active = true, uiSfxEnabled, onUiSfxEnabledChange, selectedFeatureIds, scenes, onJumpToScene, videoDurationSec, musicPreset, onMusicPresetChange, customMusicName, onCustomMusicLoaded, onClearCustomMusic, musicVolume, onMusicVolumeChange, autoDuck, onAutoDuckChange, syncVideoToVoice, onSyncVideoToVoiceChange, isSceneSyncedVoice, narrationBuffer, narrationLabel, onNarrationLoaded, onClearNarration, narrationVolume, onNarrationVolumeChange, onCaptionScriptsChange, onNotify }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [audioSection, setAudioSection] = (0, import_react.useState)("voice");
	const [englishScriptsOpen, setEnglishScriptsOpen] = (0, import_react.useState)(false);
	const [expandedEnglishScenes, setExpandedEnglishScenes] = (0, import_react.useState)({});
	const [englishVoiceConfigOpen, setEnglishVoiceConfigOpen] = (0, import_react.useState)(false);
	const [amharicScriptOpen, setAmharicScriptOpen] = (0, import_react.useState)(false);
	const [expandedAmharicScenes, setExpandedAmharicScenes] = (0, import_react.useState)({});
	const [amharicFullEditor, setAmharicFullEditor] = (0, import_react.useState)(false);
	const [amharicVoiceConfigOpen, setAmharicVoiceConfigOpen] = (0, import_react.useState)(false);
	const [showAmharicTools, setShowAmharicTools] = (0, import_react.useState)(false);
	const [voiceTab, setVoiceTab] = (0, import_react.useState)("english");
	const isPanelActive = embedded ? active : open;
	const [addisLang, setAddisLang] = (0, import_react.useState)("am");
	const [voices, setVoices] = (0, import_react.useState)([{
		id: "am-hamen",
		name: "Hamen (Amharic)",
		language: "am"
	}]);
	const [voiceId, setVoiceId] = (0, import_react.useState)("am-hamen");
	const [addisConfigured, setAddisConfigured] = (0, import_react.useState)(null);
	const [loadingVoices, setLoadingVoices] = (0, import_react.useState)(false);
	const [generatingVoice, setGeneratingVoice] = (0, import_react.useState)(false);
	const [generatingSeconds, setGeneratingSeconds] = (0, import_react.useState)(0);
	const [generatingPart, setGeneratingPart] = (0, import_react.useState)(null);
	const [voiceError, setVoiceError] = (0, import_react.useState)(null);
	const [voiceErrorReport, setVoiceErrorReport] = (0, import_react.useState)(null);
	const [showErrorReport, setShowErrorReport] = (0, import_react.useState)(false);
	const [copiedErrorReport, setCopiedErrorReport] = (0, import_react.useState)(false);
	const [scriptLang, setScriptLang] = (0, import_react.useState)("am");
	const scriptManuallyEditedRef = (0, import_react.useRef)(false);
	const [scriptText, setScriptText] = (0, import_react.useState)(() => buildAutoPromoScript(selectedFeatureIds, "am"));
	const [amharicProvider, setAmharicProvider] = (0, import_react.useState)("addis");
	const [amharicDeliveryStyle, setAmharicDeliveryStyle] = (0, import_react.useState)("expressive");
	const [amharicStability, setAmharicStability] = (0, import_react.useState)(.36);
	const [copiedSsml, setCopiedSsml] = (0, import_react.useState)(false);
	const addisTextareaRef = (0, import_react.useRef)(null);
	const [englishProvider, setEnglishProvider] = (0, import_react.useState)("elevenlabs");
	const [easyVoiceConfigured, setEasyVoiceConfigured] = (0, import_react.useState)(null);
	const [elevenLabsConfigured, setElevenLabsConfigured] = (0, import_react.useState)(null);
	const [elevenLabsVoices, setElevenLabsVoices] = (0, import_react.useState)(() => [...ELEVENLABS_FALLBACK_VOICES]);
	const [elevenLabsVoiceA, setElevenLabsVoiceA] = (0, import_react.useState)(ELEVENLABS_FALLBACK_VOICES[0].id);
	const [elevenLabsVoiceB, setElevenLabsVoiceB] = (0, import_react.useState)(ELEVENLABS_FALLBACK_VOICES[1].id);
	const [elevenLabsModelId, setElevenLabsModelId] = (0, import_react.useState)("eleven_flash_v2_5");
	const [loadingElevenLabsVoices, setLoadingElevenLabsVoices] = (0, import_react.useState)(false);
	const [englishMode, setEnglishMode] = (0, import_react.useState)("duo");
	const [englishVoiceA, setEnglishVoiceA] = (0, import_react.useState)("Kore");
	const [englishVoiceB, setEnglishVoiceB] = (0, import_react.useState)("Puck");
	const [englishStyleId, setEnglishStyleId] = (0, import_react.useState)("conversational");
	const [easyVoiceA, setEasyVoiceA] = (0, import_react.useState)("af_aoede");
	const [easyVoiceB, setEasyVoiceB] = (0, import_react.useState)("am_adam");
	const [easyVoiceSpeed, setEasyVoiceSpeed] = (0, import_react.useState)("1.0");
	const [englishSceneScripts, setEnglishSceneScripts] = (0, import_react.useState)(() => buildInteractiveEnglishSceneScripts(selectedFeatureIds, "duo"));
	const [englishSceneClips, setEnglishSceneClips] = (0, import_react.useState)({});
	const [regeneratingSceneId, setRegeneratingSceneId] = (0, import_react.useState)(null);
	const [auditioningSceneId, setAuditioningSceneId] = (0, import_react.useState)(null);
	const sceneAuditionAudioRef = (0, import_react.useRef)(null);
	const sceneAuditionUrlRef = (0, import_react.useRef)(null);
	const englishManuallyEditedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const staticOnlyClient = isStaticOnlyClient();
	const [apiBaseUrl, setApiBaseUrl] = (0, import_react.useState)(() => getConfiguredApiBaseUrl());
	const [apiServerInput, setApiServerInput] = (0, import_react.useState)(() => getConfiguredApiBaseUrl());
	const [apiServerOpen, setApiServerOpen] = (0, import_react.useState)(() => isStaticOnlyClient() && !getConfiguredApiBaseUrl());
	const [testingApiServer, setTestingApiServer] = (0, import_react.useState)(false);
	const [apiServerResult, setApiServerResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!scriptManuallyEditedRef.current) setScriptText(buildAutoPromoScript(selectedFeatureIds, scriptLang));
	}, [scriptLang, selectedFeatureIds]);
	(0, import_react.useEffect)(() => {
		const defaults = buildInteractiveEnglishSceneScripts(selectedFeatureIds, englishMode);
		setEnglishSceneScripts((prev) => {
			const next = {};
			for (const id of selectedFeatureIds) next[id] = englishManuallyEditedRef.current.has(id) && prev[id] !== void 0 ? prev[id] : defaults[id];
			return next;
		});
	}, [englishMode, selectedFeatureIds]);
	(0, import_react.useEffect)(() => {
		if (!narrationBuffer) setEnglishSceneClips({});
	}, [narrationBuffer]);
	(0, import_react.useEffect)(() => {
		if (!onCaptionScriptsChange) return;
		const amMap = {};
		if (scriptLang === "am") {
			const parsedAm = parseSceneScriptLines(scriptText, selectedFeatureIds);
			if (parsedAm && parsedAm.length === selectedFeatureIds.length) selectedFeatureIds.forEach((id, idx) => {
				amMap[id] = parsedAm[idx];
			});
		}
		onCaptionScriptsChange({
			en: englishSceneScripts,
			am: amMap
		});
	}, [
		englishSceneScripts,
		onCaptionScriptsChange,
		scriptLang,
		scriptText,
		selectedFeatureIds
	]);
	const [recordingMic, setRecordingMic] = (0, import_react.useState)(false);
	const [micSeconds, setMicSeconds] = (0, import_react.useState)(0);
	const micRecorderRef = (0, import_react.useRef)(null);
	const micStreamRef = (0, import_react.useRef)(null);
	const micTimerRef = (0, import_react.useRef)(null);
	const [previewingVoice, setPreviewingVoice] = (0, import_react.useState)(false);
	const voicePreviewAudioRef = (0, import_react.useRef)(null);
	const voicePreviewUrlRef = (0, import_react.useRef)(null);
	const musicFileRef = (0, import_react.useRef)(null);
	const voiceFileRef = (0, import_react.useRef)(null);
	const getBearerHeader = (0, import_react.useCallback)(async () => {
		const user = auth.currentUser;
		if (!user) return null;
		try {
			const token = await user.getIdToken();
			return token ? `Bearer ${token}` : null;
		} catch {
			return null;
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isPanelActive || voiceTab !== "addis") return;
		let cancelled = false;
		const loadVoices = async () => {
			const bearer = await getBearerHeader();
			if (!bearer || cancelled) return;
			if (staticOnlyClient && !apiBaseUrl) return;
			setLoadingVoices(true);
			try {
				const res = await fetch(resolveApiUrl(`/api/tts/addis/voices?language=${encodeURIComponent(addisLang)}`), { headers: { Authorization: bearer } });
				const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
				if (!res.ok || !contentType.includes("application/json") || cancelled) return;
				const data = await res.json();
				if (cancelled) return;
				if (typeof data.configured === "boolean") setAddisConfigured(data.configured);
				if (Array.isArray(data.voices) && data.voices.length > 0) {
					setVoices(data.voices);
					setVoiceId((prev) => data.voices?.some((v) => v.id === prev) ? prev : data.voices[0].id);
				}
			} catch {} finally {
				if (!cancelled) setLoadingVoices(false);
			}
		};
		loadVoices();
		return () => {
			cancelled = true;
		};
	}, [
		addisLang,
		apiBaseUrl,
		getBearerHeader,
		isPanelActive,
		staticOnlyClient,
		voiceTab
	]);
	(0, import_react.useEffect)(() => {
		if (!(isPanelActive && (voiceTab === "english" || voiceTab === "addis" && amharicProvider === "elevenlabs"))) return;
		let cancelled = false;
		const loadEnglishProviders = async () => {
			if (staticOnlyClient && !apiBaseUrl) return;
			const bearer = await getBearerHeader();
			if (!bearer || cancelled) return;
			try {
				const [evRes, elRes] = await Promise.all([voiceTab === "english" ? fetch(resolveApiUrl("/api/tts/easyvoice/status"), {
					headers: { Authorization: bearer },
					cache: "no-store"
				}).catch(() => null) : Promise.resolve(null), fetch(resolveApiUrl("/api/tts/elevenlabs/voices"), {
					headers: { Authorization: bearer },
					cache: "no-store"
				}).catch(() => null)]);
				if (cancelled) return;
				if (evRes?.ok && (evRes.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
					const evData = await evRes.json();
					if (!cancelled && typeof evData.configured === "boolean") setEasyVoiceConfigured(evData.configured);
				}
				if (elRes?.ok && (elRes.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
					setLoadingElevenLabsVoices(true);
					const elData = await elRes.json();
					if (!cancelled) {
						if (typeof elData.configured === "boolean") setElevenLabsConfigured(elData.configured);
						if (Array.isArray(elData.voices) && elData.voices.length > 0) {
							setElevenLabsVoices(elData.voices);
							setElevenLabsVoiceA((prev) => elData.voices.some((v) => v.id === prev) ? prev : elData.voices[0].id);
							setElevenLabsVoiceB((prev) => elData.voices.some((v) => v.id === prev) ? prev : elData.voices[1]?.id ?? elData.voices[0].id);
						}
						setLoadingElevenLabsVoices(false);
					}
				}
			} catch {
				if (!cancelled) setLoadingElevenLabsVoices(false);
			}
		};
		loadEnglishProviders();
		return () => {
			cancelled = true;
		};
	}, [
		amharicProvider,
		apiBaseUrl,
		getBearerHeader,
		isPanelActive,
		staticOnlyClient,
		voiceTab
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (micTimerRef.current !== null) window.clearInterval(micTimerRef.current);
			if (micRecorderRef.current && micRecorderRef.current.state !== "inactive") micRecorderRef.current.stop();
			micStreamRef.current?.getTracks().forEach((t) => t.stop());
			if (voicePreviewAudioRef.current) {
				voicePreviewAudioRef.current.pause();
				voicePreviewAudioRef.current = null;
			}
			if (voicePreviewUrlRef.current) {
				URL.revokeObjectURL(voicePreviewUrlRef.current);
				voicePreviewUrlRef.current = null;
			}
			if (sceneAuditionAudioRef.current) {
				sceneAuditionAudioRef.current.pause();
				sceneAuditionAudioRef.current = null;
			}
			if (sceneAuditionUrlRef.current) {
				URL.revokeObjectURL(sceneAuditionUrlRef.current);
				sceneAuditionUrlRef.current = null;
			}
		};
	}, []);
	const stopSceneAudition = (0, import_react.useCallback)(() => {
		if (sceneAuditionAudioRef.current) {
			sceneAuditionAudioRef.current.pause();
			sceneAuditionAudioRef.current.currentTime = 0;
			sceneAuditionAudioRef.current = null;
		}
		if (sceneAuditionUrlRef.current) {
			URL.revokeObjectURL(sceneAuditionUrlRef.current);
			sceneAuditionUrlRef.current = null;
		}
		setAuditioningSceneId(null);
	}, []);
	const stopVoicePreview = (0, import_react.useCallback)(() => {
		stopSceneAudition();
		if (voicePreviewAudioRef.current) {
			voicePreviewAudioRef.current.pause();
			voicePreviewAudioRef.current.currentTime = 0;
		}
		setPreviewingVoice(false);
	}, [stopSceneAudition]);
	const setVoicePreviewBlob = (0, import_react.useCallback)((blob) => {
		stopVoicePreview();
		if (voicePreviewUrlRef.current) {
			URL.revokeObjectURL(voicePreviewUrlRef.current);
			voicePreviewUrlRef.current = null;
		}
		if (blob) voicePreviewUrlRef.current = URL.createObjectURL(blob);
	}, [stopVoicePreview]);
	const handleToggleVoicePreview = (0, import_react.useCallback)(() => {
		if (!voicePreviewUrlRef.current) return;
		if (previewingVoice) {
			stopVoicePreview();
			return;
		}
		const audio = new Audio(voicePreviewUrlRef.current);
		audio.onended = () => setPreviewingVoice(false);
		audio.onerror = () => setPreviewingVoice(false);
		voicePreviewAudioRef.current = audio;
		setPreviewingVoice(true);
		audio.play().catch(() => setPreviewingVoice(false));
	}, [previewingVoice, stopVoicePreview]);
	const handleMusicFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setVoiceError(null);
		try {
			const buffer = await decodeAudioBlobToBuffer(file);
			onCustomMusicLoaded(buffer, file.name);
			onMusicPresetChange("custom");
			onNotify(`Loaded music track: ${file.name} (${buffer.duration.toFixed(1)}s)`, "success");
		} catch {
			onNotify("Could not decode that audio file. Try an MP3, WAV, or M4A track.");
		}
	};
	const handleVoiceFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setVoiceError(null);
		try {
			const buffer = await decodeAudioBlobToBuffer(file);
			setVoicePreviewBlob(file);
			onNarrationLoaded(buffer, file.name, file, null);
			onNotify(`Loaded narration: ${file.name} (${buffer.duration.toFixed(1)}s)`, "success");
		} catch {
			setVoiceError("Could not decode that voice file. Try MP3, WAV, or M4A.");
		}
	};
	const handleGenerateAddisVoice = async () => {
		const text = scriptText.trim();
		if (!text) {
			setVoiceError("Write or auto-fill a script first.");
			return;
		}
		const bearer = await getBearerHeader();
		if (!bearer) {
			setVoiceError("Sign in to generate Addis AI voice narration.");
			return;
		}
		const matchedSceneLines = parseSceneScriptLines(text, selectedFeatureIds);
		const isSceneLocked = Boolean(matchedSceneLines && matchedSceneLines.length > 0);
		const units = isSceneLocked ? matchedSceneLines.map((line, idx) => ({
			sceneId: selectedFeatureIds[idx],
			text: line
		})) : splitScriptIntoTtsChunks(text, 200).map((chunk) => ({
			sceneId: null,
			text: chunk
		}));
		if (units.length === 0) {
			setVoiceError("Write or auto-fill a script first.");
			return;
		}
		triggerHaptic("tap");
		setVoiceError(null);
		setVoiceErrorReport(null);
		setShowErrorReport(false);
		setCopiedErrorReport(false);
		setGeneratingVoice(true);
		setGeneratingSeconds(0);
		setGeneratingPart(units.length > 1 ? {
			current: 1,
			total: units.length,
			kind: isSceneLocked ? "Scene" : "Part"
		} : null);
		const startedAt = Date.now();
		const tickId = window.setInterval(() => {
			setGeneratingSeconds(Math.max(1, Math.floor((Date.now() - startedAt) / 1e3)));
		}, 1e3);
		const synthesizeSingleChunk = async (chunkText, partTag) => {
			const preparedText = scriptLang === "am" ? convertAmharicNumbersAndAcronymsToFidel(chunkText) : chunkText;
			if (amharicProvider === "elevenlabs") {
				const mappedStyle = amharicDeliveryStyle === "dramatic" ? "dramatic" : amharicDeliveryStyle === "energetic" ? "energetic" : amharicDeliveryStyle === "natural" ? "warm" : "conversational";
				const res = await fetch(resolveApiUrl("/api/tts/elevenlabs/generate"), {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: bearer
					},
					body: JSON.stringify({
						text: preparedText,
						mode: "solo",
						voiceA: elevenLabsVoiceA,
						modelId: "eleven_multilingual_v2",
						styleId: mappedStyle,
						stability: amharicStability
					})
				});
				const resType = (res.headers.get("content-type") ?? "").toLowerCase();
				if (!res.ok || !resType.includes("application/json")) {
					const errBody = resType.includes("application/json") ? await res.json().catch(() => null) : null;
					if (errBody?.code === "KEY_NOT_CONFIGURED") setElevenLabsConfigured(false);
					const isMissingBackend = resType.includes("text/html") && staticOnlyClient && !apiBaseUrl;
					if (isMissingBackend) setApiServerOpen(true);
					return {
						ok: false,
						error: isMissingBackend ? "Connect your Voice Backend Server URL above (e.g. Cloud Run) to generate AI voices inside the Android APK, or use Record Mic / Upload File." : errBody?.error || `ElevenLabs Multilingual v2 failed (${res.status}).`,
						report: JSON.stringify(errBody?.diagnostics ?? {
							provider: "ElevenLabs Multilingual v2 (Amharic)",
							part: partTag,
							status: res.status,
							contentType: resType,
							stability: amharicStability,
							apiBaseUrl: apiBaseUrl || "(relative)"
						}, null, 2)
					};
				}
				const data = await res.json();
				if (!data.ok || !data.audioBase64) return {
					ok: false,
					error: data.error || "ElevenLabs returned no audio.",
					report: JSON.stringify({
						part: partTag,
						data
					}, null, 2)
				};
				const bin = atob(data.audioBase64);
				const bytes = new Uint8Array(bin.length);
				for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
				const blob = new Blob([bytes], { type: data.mimeType || "audio/mpeg" });
				return {
					ok: true,
					buffer: trimAudioBufferSilence(await decodeAudioBlobToBuffer(blob)),
					blob
				};
			}
			const createRes = await fetch(resolveApiUrl("/api/tts/addis/jobs"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: bearer
				},
				body: JSON.stringify({
					text: preparedText,
					language: addisLang,
					voiceId
				})
			});
			const createType = (createRes.headers.get("content-type") ?? "").toLowerCase();
			if (!createRes.ok || !createType.includes("application/json")) {
				let msg = `Voice generation could not start (${createRes.status}).`;
				let reportText;
				if (createType.includes("application/json")) {
					const errBody = await createRes.json();
					if (errBody.code === "KEY_NOT_CONFIGURED") setAddisConfigured(false);
					if (errBody.error) msg = errBody.error;
					reportText = JSON.stringify(errBody.diagnostics ?? {
						stage: "create_job",
						part: partTag,
						status: createRes.status,
						body: errBody,
						request: {
							language: addisLang,
							voiceId,
							chunkLength: chunkText.length,
							totalLength: text.length
						}
					}, null, 2);
				} else {
					const rawText = (await createRes.text()).trim();
					const titleMatch = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText);
					const isMissingBackend = staticOnlyClient && !apiBaseUrl;
					if (isMissingBackend) setApiServerOpen(true);
					msg = isMissingBackend ? "Connect your Voice Backend Server URL above (e.g. Cloud Run) to generate AI voices inside the Android APK, or use Record Mic / Upload File." : "Server returned an unexpected HTML page instead of JSON. Refresh the page and retry.";
					reportText = JSON.stringify({
						stage: "create_job_non_json",
						part: partTag,
						status: createRes.status,
						contentType: createType,
						redirected: createRes.redirected,
						htmlTitle: titleMatch?.[1]?.trim() ?? null,
						apiBaseUrl: apiBaseUrl || "(relative)",
						bodyLength: rawText.length,
						request: {
							language: addisLang,
							voiceId,
							chunkLength: chunkText.length,
							totalLength: text.length
						}
					}, null, 2);
				}
				return {
					ok: false,
					error: msg,
					report: reportText
				};
			}
			const { jobId } = await createRes.json();
			if (!jobId) return {
				ok: false,
				error: "Could not start voice generation job. Please retry.",
				report: JSON.stringify({
					stage: "missing_job_id",
					part: partTag
				}, null, 2)
			};
			const deadline = Date.now() + 8e4;
			let ready = false;
			while (Date.now() < deadline) {
				await new Promise((resolve) => window.setTimeout(resolve, 1e3));
				const pollRes = await fetch(resolveApiUrl(`/api/tts/addis/jobs/${encodeURIComponent(jobId)}`), {
					method: "GET",
					headers: { Authorization: bearer },
					cache: "no-store"
				});
				const pollType = (pollRes.headers.get("content-type") ?? "").toLowerCase();
				if (!pollRes.ok || !pollType.includes("application/json")) {
					if (pollRes.status >= 500 || pollRes.status === 404) {
						const pollErr = pollType.includes("application/json") ? await pollRes.json() : null;
						return {
							ok: false,
							error: pollErr?.error || `Voice status check failed (${pollRes.status}).`,
							report: JSON.stringify({
								stage: "poll_job",
								part: partTag,
								status: pollRes.status,
								contentType: pollType,
								body: pollErr,
								elapsedSec: Math.round((Date.now() - startedAt) / 1e3)
							}, null, 2)
						};
					}
					continue;
				}
				const pollData = await pollRes.json();
				if (pollData.status === "ready") {
					ready = true;
					break;
				}
				if (pollData.status === "error") return {
					ok: false,
					error: (pollData.errorStatus === 502 || pollData.errorStatus === 504) && (JSON.stringify(pollData.diagnostics ?? "").includes("TTS_PROVIDER_FAILED") || JSON.stringify(pollData.diagnostics ?? "").includes("upstream_timeout")) ? `Addis AI's voice servers are currently failing (${pollData.errorStatus}). You can copy the report below for Addis AI support, or use Record Mic / Upload File right away.` : pollData.error || `Voice generation failed (${pollData.errorStatus ?? 502}).`,
					report: JSON.stringify(pollData.diagnostics ? {
						part: partTag,
						...pollData.diagnostics
					} : {
						stage: "job_failed",
						part: partTag,
						errorStatus: pollData.errorStatus,
						error: pollData.error,
						request: {
							language: addisLang,
							voiceId,
							chunkLength: chunkText.length,
							totalLength: text.length
						}
					}, null, 2)
				};
			}
			if (!ready) return {
				ok: false,
				error: `Addis AI timed out while generating part ${partTag}. Please retry.`,
				report: JSON.stringify({
					stage: "poll_timeout",
					part: partTag,
					elapsedSec: Math.round((Date.now() - startedAt) / 1e3),
					request: {
						language: addisLang,
						voiceId,
						chunkLength: chunkText.length,
						totalLength: text.length
					}
				}, null, 2)
			};
			const audioRes = await fetch(resolveApiUrl(`/api/tts/addis/jobs/${encodeURIComponent(jobId)}/audio`), {
				method: "GET",
				headers: { Authorization: bearer },
				cache: "no-store"
			});
			const contentType = (audioRes.headers.get("content-type") ?? "").toLowerCase();
			if (!audioRes.ok || !contentType.startsWith("audio/")) {
				const rawText = (await audioRes.text()).trim();
				const titleMatch = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText);
				return {
					ok: false,
					error: contentType.includes("text/html") ? "Received an HTML page instead of audio. Refresh the app and retry." : `Audio download failed (${audioRes.status}).`,
					report: JSON.stringify({
						stage: "download_job_audio",
						part: partTag,
						status: audioRes.status,
						contentType,
						redirected: audioRes.redirected,
						htmlTitle: titleMatch?.[1]?.trim() ?? null,
						bodyPreview: rawText.slice(0, 300)
					}, null, 2)
				};
			}
			const chunkBlob = await audioRes.blob();
			try {
				return {
					ok: true,
					buffer: trimAudioBufferSilence(await decodeAudioBlobToBuffer(chunkBlob)),
					blob: chunkBlob
				};
			} catch (decodeErr) {
				const decodeMsg = decodeErr instanceof Error ? decodeErr.message : "Unable to decode audio data";
				let firstBytesHex = "";
				try {
					const head = new Uint8Array(await chunkBlob.slice(0, 16).arrayBuffer());
					firstBytesHex = Array.from(head).map((b) => b.toString(16).padStart(2, "0")).join("");
				} catch {}
				return {
					ok: false,
					error: `Audio decode failed on part ${partTag}: ${decodeMsg}`,
					report: JSON.stringify({
						error: decodeMsg,
						stage: "browser_decodeAudioData",
						part: partTag,
						timestamp: (/* @__PURE__ */ new Date()).toISOString(),
						responseContentType: contentType,
						blobSize: chunkBlob.size,
						blobType: chunkBlob.type,
						firstBytesHex,
						request: {
							language: addisLang,
							voiceId,
							chunkLength: chunkText.length,
							totalLength: text.length
						}
					}, null, 2)
				};
			}
		};
		try {
			const results = new Array(units.length).fill(null);
			let firstFailure = null;
			let nextIdx = 0;
			let completedCount = 0;
			const worker = async () => {
				while (!firstFailure) {
					const idx = nextIdx;
					if (idx >= units.length) break;
					nextIdx += 1;
					const unit = units[idx];
					const subChunks = splitScriptIntoTtsChunks(unit.text, 200);
					const partPrefix = `${idx + 1}/${units.length}`;
					if (subChunks.length === 1) {
						const outcome = await synthesizeSingleChunk(subChunks[0], partPrefix);
						if (!outcome.ok) {
							if (!firstFailure) firstFailure = {
								error: outcome.error,
								report: outcome.report
							};
							return;
						}
						results[idx] = {
							buffer: outcome.buffer,
							blob: outcome.blob
						};
					} else {
						const subBuffers = [];
						for (let s = 0; s < subChunks.length; s += 1) {
							if (firstFailure) return;
							const outcome = await synthesizeSingleChunk(subChunks[s], `${partPrefix}.${s + 1}`);
							if (!outcome.ok) {
								if (!firstFailure) firstFailure = {
									error: outcome.error,
									report: outcome.report
								};
								return;
							}
							subBuffers.push(outcome.buffer);
						}
						const merged = await concatAudioBuffers(subBuffers, .12);
						results[idx] = {
							buffer: trimAudioBufferSilence(merged),
							blob: audioBufferToWavBlob(merged)
						};
					}
					completedCount += 1;
					if (units.length > 1) setGeneratingPart({
						current: Math.min(units.length, completedCount + 1),
						total: units.length,
						kind: isSceneLocked ? "Scene" : "Part"
					});
				}
			};
			const concurrency = Math.min(2, units.length);
			await Promise.all(Array.from({ length: concurrency }, () => worker()));
			if (firstFailure) {
				const fail = firstFailure;
				setVoiceError(fail.error);
				setVoiceErrorReport(fail.report);
				setShowErrorReport(true);
				return;
			}
			const readyResults = results.filter((r) => Boolean(r));
			if (readyResults.length !== units.length) {
				setVoiceError("Some voice segments did not finish. Please retry.");
				return;
			}
			const langName = ADDIS_LANGUAGES.find((l) => l.code === addisLang)?.label ?? addisLang.toUpperCase();
			const elVoiceName = elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? "Multilingual v2";
			const label = amharicProvider === "elevenlabs" ? `ElevenLabs v2 · ${elVoiceName} (${Math.round(amharicStability * 100)}%)` : `Addis AI · ${langName}`;
			if (isSceneLocked) {
				const sceneClips = {};
				const scheduled = [];
				let cursor = 0;
				for (let i = 0; i < units.length; i += 1) {
					const sid = units[i].sceneId;
					const clipBuf = readyResults[i].buffer;
					if (sid) sceneClips[sid] = clipBuf;
					const sceneDur = computeSyncedSceneDuration(clipBuf.duration);
					scheduled.push({
						startSec: cursor + PROMO_SCENE_VOICE_LEAD_IN_SEC,
						buffer: clipBuf
					});
					cursor += sceneDur;
				}
				const combinedBuffer = await renderScheduledNarrationTrack(scheduled, cursor);
				const combinedBlob = audioBufferToWavBlob(combinedBuffer);
				if (amharicProvider === "elevenlabs") setElevenLabsConfigured(true);
				else setAddisConfigured(true);
				setVoicePreviewBlob(combinedBlob);
				onSyncVideoToVoiceChange(true);
				onNarrationLoaded(combinedBuffer, label, combinedBlob, sceneClips);
				onNotify(`Synced ${units.length} ${langName} voice scenes (${cursor.toFixed(1)}s total).`, "success");
			} else {
				const decodedChunks = readyResults.map((r) => r.buffer);
				const finalBuffer = decodedChunks.length === 1 ? decodedChunks[0] : await concatAudioBuffers(decodedChunks, .16);
				const finalBlob = readyResults.length === 1 ? readyResults[0].blob : audioBufferToWavBlob(finalBuffer);
				if (amharicProvider === "elevenlabs") setElevenLabsConfigured(true);
				else setAddisConfigured(true);
				setVoicePreviewBlob(finalBlob);
				onSyncVideoToVoiceChange(true);
				onNarrationLoaded(finalBuffer, label, finalBlob, null);
				onNotify(`Generated ${langName} narration (${finalBuffer.duration.toFixed(1)}s) and synced video.`, "success");
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not generate Addis AI voice right now.";
			setVoiceError(msg);
			setVoiceErrorReport(JSON.stringify({
				error: msg,
				timestamp: (/* @__PURE__ */ new Date()).toISOString(),
				request: {
					language: addisLang,
					voiceId,
					textLength: text.length
				}
			}, null, 2));
			setShowErrorReport(true);
		} finally {
			window.clearInterval(tickId);
			setGeneratingVoice(false);
			setGeneratingSeconds(0);
			setGeneratingPart(null);
		}
	};
	const decodeBase64ToAudioBuffer = (0, import_react.useCallback)(async (audioBase64, mimeType) => {
		const binaryStr = window.atob(audioBase64);
		const bytes = new Uint8Array(binaryStr.length);
		for (let i = 0; i < binaryStr.length; i += 1) bytes[i] = binaryStr.charCodeAt(i);
		return trimAudioBufferSilence(await decodeAudioBlobToBuffer(new Blob([bytes], { type: mimeType || "audio/mpeg" })));
	}, []);
	const synthesizeEnglishScene = (0, import_react.useCallback)(async (sceneText, bearer) => {
		const endpoint = englishProvider === "elevenlabs" ? "/api/tts/elevenlabs/generate" : englishProvider === "easyvoice" ? "/api/tts/easyvoice/generate" : "/api/tts/english/generate";
		const payload = englishProvider === "elevenlabs" ? {
			text: sceneText,
			mode: englishMode,
			modelId: elevenLabsModelId,
			styleId: englishStyleId,
			voiceA: elevenLabsVoiceA,
			voiceB: elevenLabsVoiceB
		} : englishProvider === "easyvoice" ? {
			text: sceneText,
			mode: englishMode,
			voiceA: easyVoiceA,
			voiceB: easyVoiceB,
			speed: Number(easyVoiceSpeed) || 1
		} : {
			text: sceneText,
			mode: englishMode,
			styleId: englishStyleId,
			voiceA: englishVoiceA,
			voiceB: englishVoiceB
		};
		const res = await fetch(resolveApiUrl(endpoint), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: bearer
			},
			body: JSON.stringify(payload)
		});
		const contentType = (res.headers.get("content-type") ?? "").toLowerCase();
		if (contentType.includes("application/json")) {
			const data = await res.json();
			if (data.code === "KEY_NOT_CONFIGURED") {
				if (englishProvider === "easyvoice") setEasyVoiceConfigured(false);
				if (englishProvider === "elevenlabs") setElevenLabsConfigured(false);
			}
			if (res.ok && data.ok !== false && Array.isArray(data.turns) && data.turns.length > 0) {
				const decodedTurns = [];
				for (const turn of data.turns) {
					if (!turn.audioBase64) continue;
					decodedTurns.push(await decodeBase64ToAudioBuffer(turn.audioBase64, turn.mimeType));
				}
				if (decodedTurns.length > 0) {
					const stitched = decodedTurns.length === 1 ? decodedTurns[0] : await concatAudioBuffers(decodedTurns, .14);
					if (englishProvider === "easyvoice") setEasyVoiceConfigured(true);
					if (englishProvider === "elevenlabs") setElevenLabsConfigured(true);
					return {
						ok: true,
						buffer: trimAudioBufferSilence(stitched)
					};
				}
			}
			if (res.ok && data.ok !== false && typeof data.audioBase64 === "string" && data.audioBase64.length > 0) {
				const decoded = await decodeBase64ToAudioBuffer(data.audioBase64, data.mimeType || "audio/wav");
				if (englishProvider === "easyvoice") setEasyVoiceConfigured(true);
				if (englishProvider === "elevenlabs") setElevenLabsConfigured(true);
				return {
					ok: true,
					buffer: decoded
				};
			}
			return {
				ok: false,
				error: data.error || `English voice generation failed (${res.status}).`,
				report: JSON.stringify({
					stage: `${englishProvider}_tts_json_error`,
					status: res.status,
					code: data.code ?? null,
					error: data.error ?? null,
					diagnostics: data.diagnostics ?? null
				}, null, 2)
			};
		}
		if (res.ok && contentType.startsWith("audio/")) return {
			ok: true,
			buffer: trimAudioBufferSilence(await decodeAudioBlobToBuffer(await res.blob()))
		};
		const rawText = (await res.text()).trim();
		const htmlTitle = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText)?.[1]?.trim() ?? null;
		const isMissingBackend = contentType.includes("text/html") && staticOnlyClient && !apiBaseUrl;
		if (isMissingBackend) setApiServerOpen(true);
		return {
			ok: false,
			error: isMissingBackend ? "Android APK needs your Voice Backend Server URL (for example Cloud Run) to run Gemini AI, ElevenLabs, EasyVoice & Addis AI. Set it above and tap Save & Test, or use Record Mic / Upload File." : contentType.includes("text/html") ? "Server returned an HTML page instead of voice audio. Check your Voice Backend Server URL or refresh once and retry." : `English voice generation failed (${res.status}). Please retry.`,
			report: JSON.stringify({
				stage: `${englishProvider}_tts_unexpected_response`,
				status: res.status,
				contentType,
				redirected: res.redirected,
				htmlTitle,
				apiBaseUrl: apiBaseUrl || "(relative)",
				bodyPreview: rawText.slice(0, 240)
			}, null, 2)
		};
	}, [
		apiBaseUrl,
		decodeBase64ToAudioBuffer,
		easyVoiceA,
		easyVoiceB,
		easyVoiceSpeed,
		elevenLabsModelId,
		elevenLabsVoiceA,
		elevenLabsVoiceB,
		englishMode,
		englishProvider,
		englishStyleId,
		englishVoiceA,
		englishVoiceB,
		staticOnlyClient
	]);
	const publishSyncedEnglishClips = (0, import_react.useCallback)(async (clipsMap, notifyMsg) => {
		const scheduled = [];
		let cursor = 0;
		for (const sid of selectedFeatureIds) {
			const clip = clipsMap[sid];
			if (clip) {
				const sceneDur = computeSyncedSceneDuration(clip.duration);
				scheduled.push({
					startSec: cursor + PROMO_SCENE_VOICE_LEAD_IN_SEC,
					buffer: clip
				});
				cursor += sceneDur;
			} else cursor += 3.6;
		}
		if (scheduled.length === 0) return;
		const combinedBuffer = await renderScheduledNarrationTrack(scheduled, cursor);
		const combinedBlob = audioBufferToWavBlob(combinedBuffer);
		const activeVoiceALabel = englishProvider === "elevenlabs" ? elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? "Voice 1" : englishProvider === "easyvoice" ? EASYVOICE_VOICES.find((v) => v.id === easyVoiceA)?.name ?? easyVoiceA : englishVoiceA;
		const activeVoiceBLabel = englishProvider === "elevenlabs" ? elevenLabsVoices.find((v) => v.id === elevenLabsVoiceB)?.name ?? "Voice 2" : englishProvider === "easyvoice" ? EASYVOICE_VOICES.find((v) => v.id === easyVoiceB)?.name ?? easyVoiceB : englishVoiceB;
		const providerPrefix = englishProvider === "elevenlabs" ? "ElevenLabs" : englishProvider === "easyvoice" ? "EasyVoice" : "Gemini AI";
		const modeLabel = englishMode === "duo" ? `${providerPrefix} Duo · ${activeVoiceALabel} & ${activeVoiceBLabel}` : `${providerPrefix} · ${activeVoiceALabel}`;
		setEnglishSceneClips(clipsMap);
		setVoicePreviewBlob(combinedBlob);
		onSyncVideoToVoiceChange(true);
		onNarrationLoaded(combinedBuffer, modeLabel, combinedBlob, clipsMap);
		onNotify(notifyMsg, "success");
	}, [
		easyVoiceA,
		easyVoiceB,
		elevenLabsVoiceA,
		elevenLabsVoiceB,
		elevenLabsVoices,
		englishMode,
		englishProvider,
		englishVoiceA,
		englishVoiceB,
		onNarrationLoaded,
		onNotify,
		onSyncVideoToVoiceChange,
		selectedFeatureIds,
		setVoicePreviewBlob
	]);
	const handleGenerateAllEnglishScenes = async () => {
		const bearer = await getBearerHeader();
		if (!bearer) {
			setVoiceError("Sign in to generate free interactive English narration.");
			return;
		}
		const units = selectedFeatureIds.map((id) => ({
			id,
			text: (englishSceneScripts[id] ?? "").trim()
		}));
		if (units.some((u) => !u.text)) {
			setVoiceError("Every scene needs a short narration line before generating.");
			return;
		}
		triggerHaptic("tap");
		stopSceneAudition();
		setVoiceError(null);
		setVoiceErrorReport(null);
		setGeneratingVoice(true);
		setGeneratingSeconds(0);
		setGeneratingPart({
			current: 1,
			total: units.length,
			kind: "Scene"
		});
		const startedAt = Date.now();
		const tickId = window.setInterval(() => {
			setGeneratingSeconds(Math.max(1, Math.floor((Date.now() - startedAt) / 1e3)));
		}, 1e3);
		try {
			const nextClips = {};
			let firstError = null;
			let nextIdx = 0;
			let doneCount = 0;
			const worker = async () => {
				while (!firstError) {
					const idx = nextIdx;
					if (idx >= units.length) break;
					nextIdx += 1;
					const item = units[idx];
					const outcome = await synthesizeEnglishScene(item.text, bearer);
					if (!outcome.ok) {
						if (!firstError) firstError = {
							error: outcome.error,
							report: outcome.report
						};
						return;
					}
					nextClips[item.id] = outcome.buffer;
					doneCount += 1;
					setGeneratingPart({
						current: Math.min(units.length, doneCount + 1),
						total: units.length,
						kind: "Scene"
					});
				}
			};
			const concurrency = Math.min(2, units.length);
			await Promise.all(Array.from({ length: concurrency }, () => worker()));
			if (firstError) {
				const fail = firstError;
				setVoiceError(fail.error);
				if (fail.report) {
					setVoiceErrorReport(fail.report);
					setShowErrorReport(true);
				}
				return;
			}
			const totalSec = units.reduce((sum, u) => sum + (nextClips[u.id] ? computeSyncedSceneDuration(nextClips[u.id].duration) : 0), 0);
			await publishSyncedEnglishClips(nextClips, `Generated ${units.length} interactive English scenes (${totalSec.toFixed(1)}s synced).`);
		} catch (err) {
			setVoiceError(err instanceof Error ? err.message : "Could not generate English narration right now.");
		} finally {
			window.clearInterval(tickId);
			setGeneratingVoice(false);
			setGeneratingSeconds(0);
			setGeneratingPart(null);
		}
	};
	const handleRegenerateSingleEnglishScene = async (sceneId, sceneLabel) => {
		const line = (englishSceneScripts[sceneId] ?? "").trim();
		if (!line) {
			setVoiceError(`Enter a narration line for ${sceneLabel} first.`);
			return;
		}
		const bearer = await getBearerHeader();
		if (!bearer) {
			setVoiceError("Sign in to generate free interactive English narration.");
			return;
		}
		triggerHaptic("tap");
		stopSceneAudition();
		setVoiceError(null);
		setVoiceErrorReport(null);
		setRegeneratingSceneId(sceneId);
		try {
			const outcome = await synthesizeEnglishScene(line, bearer);
			if (!outcome.ok) {
				setVoiceError(outcome.error);
				if (outcome.report) {
					setVoiceErrorReport(outcome.report);
					setShowErrorReport(true);
				}
				return;
			}
			const mergedClips = {
				...englishSceneClips,
				[sceneId]: outcome.buffer
			};
			await publishSyncedEnglishClips(mergedClips, `Updated ${sceneLabel} (${outcome.buffer.duration.toFixed(1)}s) and re-synced video.`);
			onJumpToScene?.(sceneId);
		} catch (err) {
			setVoiceError(err instanceof Error ? err.message : `Could not update voice for ${sceneLabel}.`);
		} finally {
			setRegeneratingSceneId(null);
		}
	};
	const handleAuditionEnglishScene = (sceneId) => {
		const clip = englishSceneClips[sceneId];
		if (!clip) return;
		triggerHaptic("tap");
		if (auditioningSceneId === sceneId) {
			stopSceneAudition();
			return;
		}
		stopVoicePreview();
		const wavBlob = audioBufferToWavBlob(clip);
		const url = URL.createObjectURL(wavBlob);
		const audio = new Audio(url);
		audio.onended = () => stopSceneAudition();
		audio.onerror = () => stopSceneAudition();
		sceneAuditionUrlRef.current = url;
		sceneAuditionAudioRef.current = audio;
		setAuditioningSceneId(sceneId);
		onJumpToScene?.(sceneId);
		audio.play().catch(() => stopSceneAudition());
	};
	const handleInsertEnglishCue = (sceneId, cue) => {
		triggerHaptic("tap");
		englishManuallyEditedRef.current.add(sceneId);
		setEnglishSceneScripts((prev) => {
			const current = (prev[sceneId] ?? "").trim();
			const updated = current ? `${current} ${cue}` : cue;
			return {
				...prev,
				[sceneId]: updated
			};
		});
	};
	const handleCopyErrorReport = async () => {
		if (!voiceErrorReport) return;
		try {
			await navigator.clipboard.writeText(voiceErrorReport);
			setCopiedErrorReport(true);
			onNotify("Copied full voice error report.", "success");
			window.setTimeout(() => setCopiedErrorReport(false), 2200);
		} catch {
			onNotify("Could not copy automatically — select the text inside the error box.");
		}
	};
	const handleStartMicRecording = async () => {
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			setVoiceError("Microphone recording is not supported in this browser.");
			return;
		}
		setVoiceError(null);
		triggerHaptic("tap");
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			micStreamRef.current = stream;
			const chunks = [];
			const recorder = new MediaRecorder(stream);
			micRecorderRef.current = recorder;
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) chunks.push(ev.data);
			};
			recorder.onstop = () => {
				stream.getTracks().forEach((t) => t.stop());
				micStreamRef.current = null;
				if (micTimerRef.current !== null) {
					window.clearInterval(micTimerRef.current);
					micTimerRef.current = null;
				}
				setRecordingMic(false);
				const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
				if (blob.size === 0) return;
				decodeAudioBlobToBuffer(blob).then((buffer) => {
					setVoicePreviewBlob(blob);
					onNarrationLoaded(buffer, "Mic Recording", blob, null);
					onNotify(`Recorded voiceover (${buffer.duration.toFixed(1)}s).`, "success");
				}).catch(() => {
					setVoiceError("Could not decode microphone recording.");
				});
			};
			setMicSeconds(0);
			setRecordingMic(true);
			recorder.start(250);
			micTimerRef.current = window.setInterval(() => {
				setMicSeconds((s) => s + 1);
			}, 1e3);
		} catch {
			setVoiceError("Microphone permission was denied or unavailable.");
		}
	};
	const handleStopMicRecording = () => {
		triggerHaptic("tap");
		if (micRecorderRef.current && micRecorderRef.current.state !== "inactive") micRecorderRef.current.stop();
	};
	const summaryLabel = (() => {
		const parts = [];
		if (musicPreset === "custom" && customMusicName) parts.push("Custom music");
		else if (musicPreset !== "none") {
			const found = PROMO_MUSIC_PRESETS.find((p) => p.id === musicPreset);
			if (found) parts.push(found.label);
		}
		if (narrationBuffer) parts.push(`Voice ${narrationBuffer.duration.toFixed(1)}s`);
		return parts.length > 0 ? parts.join(" · ") : "Optional";
	})();
	const matchedSceneLines = parseSceneScriptLines(scriptText, selectedFeatureIds);
	const narrationOverflows = Boolean(!syncVideoToVoice && narrationBuffer && narrationBuffer.duration + .25 > videoDurationSec + .4);
	const musicActiveLabel = musicPreset === "custom" && customMusicName ? "Custom" : musicPreset !== "none" ? PROMO_MUSIC_PRESETS.find((p) => p.id === musicPreset)?.label ?? "On" : uiSfxEnabled ? "SFX On" : "Off";
	const voiceActiveLabel = narrationBuffer ? `${narrationBuffer.duration.toFixed(0)}s` : "None";
	const showMusicSection = !embedded || audioSection === "music";
	const showVoiceSection = !embedded || audioSection === "voice";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: embedded ? "space-y-3.5" : "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: musicFileRef,
				type: "file",
				accept: "audio/*",
				className: "hidden",
				onChange: (e) => void handleMusicFileChange(e)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: voiceFileRef,
				type: "file",
				accept: "audio/*",
				className: "hidden",
				onChange: (e) => void handleVoiceFileChange(e)
			}),
			!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-expanded": open,
				onClick: () => {
					triggerHaptic("tap");
					setOpen((v) => !v);
				},
				className: "w-full min-h-[44px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, {
						size: 14,
						className: "text-[#FF6A00]"
					}), "Music & Voice Narration"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: summaryLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
						size: 15,
						className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${open ? "rotate-180" : ""}`
					})]
				})]
			}),
			(embedded || open) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: embedded ? "space-y-3.5" : "px-3.5 pb-3.5 pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-4 bg-white dark:bg-[var(--dark-surface)]",
				children: [
					embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled,
							onClick: () => {
								triggerHaptic("tap");
								setAudioSection("voice");
							},
							className: `min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${audioSection === "voice" ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 13 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voiceover" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono tabular-nums opacity-75",
									children: ["· ", voiceActiveLabel]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled,
							onClick: () => {
								triggerHaptic("tap");
								setAudioSection("music");
							},
							className: `min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${audioSection === "music" ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { size: 13 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Music & SFX" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono tabular-nums opacity-75",
									children: ["· ", musicActiveLabel]
								})
							]
						})]
					}),
					showMusicSection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Background Music"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled,
										onClick: () => musicFileRef.current?.click(),
										className: "text-[11px] font-semibold text-[#FF6A00] hover:underline inline-flex items-center gap-1 disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 12 }), "Upload MP3/WAV"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1.5",
									children: PROMO_MUSIC_PRESETS.map((preset) => {
										const activePreset = musicPreset === preset.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled,
											onClick: () => {
												triggerHaptic("tap");
												onMusicPresetChange(preset.id);
											},
											className: `min-h-[38px] px-2.5 py-1.5 rounded-lg text-left transition-colors border ${activePreset ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00]/50 text-[#08246B] dark:text-white" : "bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold leading-tight",
												children: preset.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] opacity-80 leading-snug break-words",
												children: preset.hint
											})]
										}, preset.id);
									})
								}),
								customMusicName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-1.5 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-medium text-[#08246B] dark:text-white leading-snug break-all",
										children: ["Custom: ", customMusicName]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled,
										onClick: onClearCustomMusic,
										"aria-label": "Remove custom music",
										className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#EF4444] p-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
									})]
								}),
								musicPreset !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 12 }), "Music Volume"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono tabular-nums",
												children: [Math.round(musicVolume * 100), "%"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											"aria-label": "Music volume",
											min: .05,
											max: 1,
											step: .05,
											disabled,
											value: musicVolume,
											onChange: (e) => onMusicVolumeChange(Number(e.target.value)),
											className: "w-full accent-[#FF6A00] cursor-pointer"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: autoDuck,
												disabled,
												onChange: (e) => onAutoDuckChange(e.target.checked),
												className: "rounded border-[#DDE4EA] accent-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-duck music softly while narrator speaks" })]
										})
									]
								})
							]
						}), onUiSfxEnabledChange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "CC0 Studio & Phone Sound FX"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "CC0 impacts, risers, whooshes, pops, ticks & typing + vibrate, ringtone & DTMF cues"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": Boolean(uiSfxEnabled),
								disabled,
								onClick: () => {
									triggerHaptic("tap");
									onUiSfxEnabledChange(!uiSfxEnabled);
								},
								className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${uiSfxEnabled ? "bg-[#FF6A00]" : "bg-[#CBD5E1] dark:bg-[var(--dark-border)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${uiSfxEnabled ? "translate-x-6" : "translate-x-1"}` })
							})]
						})]
					}),
					showVoiceSection && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: embedded ? "space-y-3" : "pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
						children: [
							!embedded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-semibold text-[#08246B] dark:text-white",
								children: "Voice Narration"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									{
										id: "english",
										label: "English AI"
									},
									{
										id: "addis",
										label: "Amharic / Addis"
									},
									{
										id: "mic",
										label: "Record Mic"
									},
									{
										id: "upload",
										label: "Upload File"
									}
								].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled,
									onClick: () => {
										triggerHaptic("tap");
										setVoiceError(null);
										setVoiceTab(tab.id);
									},
									className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${voiceTab === tab.id ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: tab.label
								}, tab.id))
							}),
							(staticOnlyClient || apiServerOpen) && (voiceTab === "english" || voiceTab === "addis") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": apiServerOpen,
									onClick: () => {
										triggerHaptic("tap");
										setApiServerOpen((v) => !v);
									},
									className: "w-full min-h-[38px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, {
											size: 14,
											className: apiBaseUrl ? "text-[#10B981] shrink-0" : "text-[#FF6A00] shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11.5px] font-semibold text-[#08246B] dark:text-white leading-tight",
												children: "Voice Backend Server"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
												children: apiBaseUrl ? apiBaseUrl : "Not connected — set Cloud Run / Web server URL for APK voice"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 14,
										className: `shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${apiServerOpen ? "rotate-180" : ""}`
									})]
								}), apiServerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"AI voice providers run on your Node backend (",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: "server.ts"
												}),
												"). Paste your deployed HTTPS server URL (e.g. Cloud Run) so Gemini AI, ElevenLabs, EasyVoice & Addis AI work directly inside the Android APK."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "url",
												value: apiServerInput,
												onChange: (e) => setApiServerInput(e.target.value),
												placeholder: "https://your-service.run.app",
												"aria-label": "Voice backend server HTTPS URL",
												className: "flex-1 min-w-0 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:ring-2 focus:ring-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: testingApiServer || !apiServerInput.trim(),
													onClick: async () => {
														triggerHaptic("tap");
														setTestingApiServer(true);
														setApiServerResult(null);
														setVoiceError(null);
														try {
															const check = await testApiServerHealth(apiServerInput);
															setApiServerResult(check);
															if (check.ok) {
																const saved = setConfiguredApiBaseUrl(check.origin);
																setApiBaseUrl(saved);
																setApiServerInput(saved);
																onNotify("Voice server connected.", "success");
															}
														} catch (err) {
															setApiServerResult({
																ok: false,
																origin: "",
																error: err instanceof Error ? err.message : "Invalid HTTPS URL."
															});
														} finally {
															setTestingApiServer(false);
														}
													},
													className: "min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-[11px] font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
													children: [testingApiServer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
														size: 12,
														className: "animate-spin"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save & Test" })]
												}), apiBaseUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														clearConfiguredApiBaseUrl();
														setApiBaseUrl("");
														setApiServerInput("");
														setApiServerResult(null);
													},
													className: "min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
													children: "Clear"
												})]
											})]
										}),
										apiServerResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `rounded-lg px-2.5 py-1.5 text-[11px] leading-snug ${apiServerResult.ok ? "bg-[#ECFDF5] dark:bg-[#10B981]/12 border border-[#10B981]/35 text-[#065F46] dark:text-[#6EE7B7]" : "bg-[#FEF2F2] dark:bg-[#EF4444]/12 border border-[#EF4444]/35 text-[#991B1B] dark:text-[#FCA5A5]"}`,
											children: apiServerResult.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Connected to ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: apiServerResult.origin
												}),
												" · Ready:",
												" ",
												[
													apiServerResult.ttsConfigured?.gemini ? "Gemini AI" : null,
													apiServerResult.ttsConfigured?.elevenlabs ? "ElevenLabs" : null,
													apiServerResult.ttsConfigured?.easyvoice ? "EasyVoice" : null,
													apiServerResult.ttsConfigured?.addis ? "Addis AI" : null
												].filter(Boolean).join(", ") || "No TTS keys set on server yet"
											] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: apiServerResult.error })
										})
									]
								})]
							}),
							voiceTab === "english" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
											children: "Interactive English Studio"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "2-voice dialogue · Per-scene edit & audition"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [
											{
												id: "elevenlabs",
												label: "ElevenLabs"
											},
											{
												id: "easyvoice",
												label: "EasyVoice"
											},
											{
												id: "gemini",
												label: "Gemini AI"
											}
										].map((eng) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
											onClick: () => {
												triggerHaptic("tap");
												setVoiceError(null);
												setVoiceErrorReport(null);
												setEnglishProvider(eng.id);
											},
											className: `min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${englishProvider === eng.id ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: eng.label
										}, eng.id))
									}),
									englishProvider === "elevenlabs" && elevenLabsConfigured === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed",
										children: [
											"Add ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold",
												children: "ELEVENLABS_API_KEY"
											}),
											" in",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Secrets" }),
											" to generate ElevenLabs voices, or switch to",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gemini AI" }),
											" above."
										]
									}),
									englishProvider === "easyvoice" && easyVoiceConfigured === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed",
										children: [
											"Add ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold",
												children: "EASYVOICE_API_KEY"
											}),
											" in",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Secrets" }),
											" to generate EasyVoice narration, or switch to",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ElevenLabs" }),
											" / ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gemini AI" }),
											" above."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [{
											id: "duo",
											label: "Duo Dialogue (2 Voices)"
										}, {
											id: "solo",
											label: "Solo Narrator"
										}].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
											onClick: () => {
												triggerHaptic("tap");
												englishManuallyEditedRef.current.clear();
												setEnglishMode(m.id);
											},
											className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${englishMode === m.id ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: m.label
										}, m.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-expanded": englishVoiceConfigOpen,
											onClick: () => {
												triggerHaptic("tap");
												setEnglishVoiceConfigOpen((v) => !v);
											},
											className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Voices & Style"
												}), !englishVoiceConfigOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
													children: [
														englishProvider === "elevenlabs" ? elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? "ElevenLabs" : englishProvider === "easyvoice" ? EASYVOICE_VOICES.find((v) => v.id === easyVoiceA)?.name ?? "EasyVoice" : ENGLISH_VOICES.find((v) => v.id === englishVoiceA)?.name ?? englishVoiceA,
														englishMode === "duo" ? " + Co-Host" : "",
														" ·",
														" ",
														englishProvider === "easyvoice" ? `${easyVoiceSpeed}x` : ENGLISH_NARRATION_STYLES.find((s) => s.id === englishStyleId)?.label ?? "Conversational"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: englishVoiceConfigOpen ? "Hide" : "Options" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 14,
													className: `transition-transform ${englishVoiceConfigOpen ? "rotate-180" : ""}`
												})]
											})]
										}), englishVoiceConfigOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: [englishMode === "duo" ? "Host Voice" : "Narrator", englishProvider === "elevenlabs" && loadingElevenLabsVoices ? " …" : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: Mic,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select English narrator voice",
															value: englishProvider === "elevenlabs" ? elevenLabsVoiceA : englishProvider === "easyvoice" ? easyVoiceA : englishVoiceA,
															onChange: (val) => {
																triggerHaptic("tap");
																if (englishProvider === "elevenlabs") setElevenLabsVoiceA(val);
																else if (englishProvider === "easyvoice") setEasyVoiceA(val);
																else setEnglishVoiceA(val);
															},
															options: (englishProvider === "elevenlabs" ? elevenLabsVoices : englishProvider === "easyvoice" ? EASYVOICE_VOICES : ENGLISH_VOICES).map((v) => ({
																value: v.id,
																label: v.name,
																sublabel: v.tone
															}))
														})]
													}), englishMode === "duo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Co-Host Voice"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: Users,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select co-host voice",
															value: englishProvider === "elevenlabs" ? elevenLabsVoiceB : englishProvider === "easyvoice" ? easyVoiceB : englishVoiceB,
															onChange: (val) => {
																triggerHaptic("tap");
																if (englishProvider === "elevenlabs") setElevenLabsVoiceB(val);
																else if (englishProvider === "easyvoice") setEasyVoiceB(val);
																else setEnglishVoiceB(val);
															},
															options: (englishProvider === "elevenlabs" ? elevenLabsVoices : englishProvider === "easyvoice" ? EASYVOICE_VOICES : ENGLISH_VOICES).map((v) => ({
																value: v.id,
																label: v.name,
																sublabel: v.tone
															}))
														})]
													}) : englishProvider === "easyvoice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Speaking Pace"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select EasyVoice speaking pace",
															value: easyVoiceSpeed,
															onChange: (val) => {
																triggerHaptic("tap");
																setEasyVoiceSpeed(val);
															},
															options: EASYVOICE_SPEEDS.map((sp) => ({
																value: sp.id,
																label: sp.label,
																sublabel: sp.hint
															}))
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Delivery Style"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select narration style",
															value: englishStyleId,
															onChange: (val) => {
																triggerHaptic("tap");
																setEnglishStyleId(val);
															},
															options: ENGLISH_NARRATION_STYLES.map((st) => ({
																value: st.id,
																label: st.label,
																sublabel: st.hint
															}))
														})]
													})]
												}),
												englishProvider === "elevenlabs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: englishMode === "duo" ? "grid grid-cols-1 sm:grid-cols-2 gap-2" : "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "ElevenLabs Model"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select ElevenLabs voice model",
															value: elevenLabsModelId,
															onChange: (val) => {
																triggerHaptic("tap");
																setElevenLabsModelId(val);
															},
															options: ELEVENLABS_MODELS.map((m) => ({
																value: m.id,
																label: m.label,
																sublabel: m.hint
															}))
														})]
													}), englishMode === "duo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Conversation Vibe"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
															ariaLabel: "Select conversation vibe",
															value: englishStyleId,
															onChange: (val) => {
																triggerHaptic("tap");
																setEnglishStyleId(val);
															},
															options: ENGLISH_NARRATION_STYLES.map((st) => ({
																value: st.id,
																label: st.label,
																sublabel: st.hint
															}))
														})]
													})]
												}),
												englishMode === "duo" && englishProvider !== "elevenlabs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: englishProvider === "easyvoice" ? "Dialogue Pace" : "Conversation Vibe"
													}), englishProvider === "easyvoice" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														compact: true,
														variant: "inset",
														icon: SlidersVertical,
														disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
														ariaLabel: "Select EasyVoice dialogue pace",
														value: easyVoiceSpeed,
														onChange: (val) => {
															triggerHaptic("tap");
															setEasyVoiceSpeed(val);
														},
														options: EASYVOICE_SPEEDS.map((sp) => ({
															value: sp.id,
															label: sp.label,
															sublabel: sp.hint
														}))
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														compact: true,
														variant: "inset",
														icon: SlidersVertical,
														disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
														ariaLabel: "Select conversation vibe",
														value: englishStyleId,
														onChange: (val) => {
															triggerHaptic("tap");
															setEnglishStyleId(val);
														},
														options: ENGLISH_NARRATION_STYLES.map((st) => ({
															value: st.id,
															label: st.label,
															sublabel: st.hint
														}))
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-expanded": englishScriptsOpen,
											onClick: () => {
												triggerHaptic("tap");
												setEnglishScriptsOpen((v) => !v);
											},
											className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Scene Scripts"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														selectedFeatureIds.length,
														" scenes",
														Object.keys(englishSceneClips).length > 0 ? ` · ${Object.keys(englishSceneClips).length} voiced` : ""
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: englishScriptsOpen ? "Hide" : "Expand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 14,
													className: `transition-transform ${englishScriptsOpen ? "rotate-180" : ""}`
												})]
											})]
										}), englishScriptsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 px-1 pb-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Tap any scene to edit"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														if (selectedFeatureIds.every((id) => expandedEnglishScenes[id])) setExpandedEnglishScenes({});
														else {
															const next = {};
															selectedFeatureIds.forEach((id) => {
																next[id] = true;
															});
															setExpandedEnglishScenes(next);
														}
													},
													className: "text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap",
													children: selectedFeatureIds.every((id) => expandedEnglishScenes[id]) ? "Collapse all" : "Expand all"
												})]
											}), selectedFeatureIds.map((sceneId, idx) => {
												const meta = scenes?.find((s) => s.id === sceneId);
												const indexLabel = meta?.indexLabel ?? String(idx + 1).padStart(2, "0");
												const titleLabel = meta?.shortTitle ?? `Scene ${idx + 1}`;
												const clip = englishSceneClips[sceneId];
												const isRegenThis = regeneratingSceneId === sceneId;
												const isPlayingThis = auditioningSceneId === sceneId;
												const lineVal = englishSceneScripts[sceneId] ?? "";
												const isSceneOpen = Boolean(expandedEnglishScenes[sceneId]);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-h-[38px] px-2.5 py-1.5 flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															"aria-expanded": isSceneOpen,
															onClick: () => {
																triggerHaptic("tap");
																setExpandedEnglishScenes((prev) => ({
																	...prev,
																	[sceneId]: !prev[sceneId]
																}));
															},
															className: "min-w-0 flex-1 text-left flex flex-col items-start gap-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words",
																children: [
																	indexLabel,
																	". ",
																	titleLabel
																]
															}), !isSceneOpen && lineVal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
																children: lineVal
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 shrink-0",
															children: [
																clip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-[10px] font-mono tabular-nums text-[#059669] dark:text-[#34D399]",
																	children: [clip.duration.toFixed(1), "s"]
																}),
																clip && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	disabled: disabled || generatingVoice,
																	onClick: () => handleAuditionEnglishScene(sceneId),
																	"aria-label": isPlayingThis ? `Stop ${titleLabel}` : `Play ${titleLabel}`,
																	className: "w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[#08246B] dark:text-white flex items-center justify-center transition-colors",
																	children: isPlayingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 12 })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	"aria-label": isSceneOpen ? `Collapse ${titleLabel}` : `Expand ${titleLabel}`,
																	onClick: () => {
																		triggerHaptic("tap");
																		setExpandedEnglishScenes((prev) => ({
																			...prev,
																			[sceneId]: !prev[sceneId]
																		}));
																	},
																	className: "w-7 h-7 rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
																		size: 14,
																		className: `transition-transform ${isSceneOpen ? "rotate-180 text-[#FF6A00]" : ""}`
																	})
																})
															]
														})]
													}), isSceneOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "p-2.5 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
															rows: 2,
															maxLength: 1200,
															disabled: disabled || generatingVoice || isRegenThis,
															value: lineVal,
															onChange: (e) => {
																englishManuallyEditedRef.current.add(sceneId);
																const nextVal = e.target.value;
																setEnglishSceneScripts((prev) => ({
																	...prev,
																	[sceneId]: nextVal
																}));
															},
															placeholder: englishMode === "duo" ? "Host: Your line... || CoHost: |yeah| Reaction..." : "Write what the narrator says during this scene...",
															className: "w-full p-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11.5px] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "flex flex-wrap items-center gap-1",
																children: [
																	{
																		label: "+ Laugh",
																		token: "<laugh>"
																	},
																	{
																		label: "+ Gasp",
																		token: "<gasp>"
																	},
																	{
																		label: "+ Yeah",
																		token: "|yeah|"
																	}
																].map((cue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	disabled: disabled || generatingVoice || isRegenThis,
																	onClick: () => handleInsertEnglishCue(sceneId, cue.token),
																	className: "px-2 py-0.5 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
																	children: cue.label
																}, cue.token))
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled: disabled || generatingVoice || Boolean(regeneratingSceneId) || !lineVal.trim(),
																		onClick: () => void handleRegenerateSingleEnglishScene(sceneId, `${indexLabel}. ${titleLabel}`),
																		className: "h-7 px-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 disabled:opacity-50 transition-colors",
																		children: [isRegenThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
																			size: 11,
																			className: "animate-spin text-[#FF6A00]"
																		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
																			size: 11,
																			className: "text-[#FF6A00]"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: clip ? "Re-voice" : "Voice" })]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: () => {
																			triggerHaptic("tap");
																			onJumpToScene?.(sceneId);
																		},
																		className: "h-7 px-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
																		children: "Preview"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		disabled: disabled || generatingVoice || isRegenThis,
																		onClick: () => {
																			triggerHaptic("tap");
																			englishManuallyEditedRef.current.delete(sceneId);
																			const fresh = buildInteractiveEnglishSceneScripts([sceneId], englishMode)[sceneId];
																			setEnglishSceneScripts((prev) => ({
																				...prev,
																				[sceneId]: fresh
																			}));
																		},
																		className: "text-[10px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors px-1",
																		children: "Reset"
																	})
																]
															})]
														})]
													})]
												}, sceneId);
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-end gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: disabled || generatingVoice || Boolean(regeneratingSceneId),
											onClick: () => void handleGenerateAllEnglishScenes(),
											className: "w-full sm:w-auto min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors",
											children: [generatingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
												size: 14,
												className: "animate-spin"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
												name: "fi-rr-waveform-path",
												className: "text-[14px] text-[#FF6A00]"
											}), generatingVoice ? generatingPart ? `Voicing ${generatingPart.kind} ${generatingPart.current}/${generatingPart.total}${generatingSeconds > 0 ? ` · ${generatingSeconds}s` : "..."}` : `Generating... ${generatingSeconds}s` : englishMode === "duo" ? `Generate Interactive Duo (${selectedFeatureIds.length} Scenes)` : `Generate English Voice (${selectedFeatureIds.length} Scenes)`]
										})
									})
								]
							}),
							voiceTab === "addis" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [{
											id: "addis",
											label: "Addis AI (Native)"
										}, {
											id: "elevenlabs",
											label: "ElevenLabs v2 (Expressive)"
										}].map((eng) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: disabled || generatingVoice,
											onClick: () => {
												triggerHaptic("tap");
												setVoiceError(null);
												setVoiceErrorReport(null);
												setAmharicProvider(eng.id);
											},
											className: `min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${amharicProvider === eng.id ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: eng.label
										}, eng.id))
									}),
									amharicProvider === "addis" && addisConfigured === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed",
										children: [
											"Add ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold",
												children: "ADDIS_API_KEY"
											}),
											" in",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Secrets" }),
											" for native Addis AI voices, or switch to",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ElevenLabs v2" }),
											" above."
										]
									}),
									amharicProvider === "elevenlabs" && elevenLabsConfigured === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed",
										children: [
											"Add ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-semibold",
												children: "ELEVENLABS_API_KEY"
											}),
											" in",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Secrets" }),
											" to use ElevenLabs Multilingual v2 for expressive Amharic."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-expanded": amharicVoiceConfigOpen,
											onClick: () => {
												triggerHaptic("tap");
												setAmharicVoiceConfigOpen((v) => !v);
											},
											className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Voice & Delivery"
												}), !amharicVoiceConfigOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
													children: amharicProvider === "addis" ? `${ADDIS_LANGUAGES.find((l) => l.code === addisLang)?.label ?? "Amharic"} · ${voices.find((v) => v.id === voiceId)?.name ?? voiceId}` : `${elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? "ElevenLabs"} · ${Math.round(amharicStability * 100)}% stability`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: amharicVoiceConfigOpen ? "Hide" : "Options" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 14,
													className: `transition-transform ${amharicVoiceConfigOpen ? "rotate-180" : ""}`
												})]
											})]
										}), amharicVoiceConfigOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
											children: amharicProvider === "addis" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Language"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														compact: true,
														variant: "inset",
														icon: Globe,
														disabled: disabled || generatingVoice,
														ariaLabel: "Select narration language",
														value: addisLang,
														onChange: (val) => {
															triggerHaptic("tap");
															setAddisLang(val);
														},
														options: ADDIS_LANGUAGES.map((lang) => ({
															value: lang.code,
															label: lang.label,
															sublabel: lang.nativeLabel !== lang.label ? lang.nativeLabel : void 0
														}))
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: ["Narrator ", loadingVoices ? "…" : ""]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														compact: true,
														variant: "inset",
														icon: Mic,
														disabled: disabled || generatingVoice || loadingVoices,
														ariaLabel: "Select voice narrator",
														value: voiceId,
														onChange: (val) => {
															triggerHaptic("tap");
															setVoiceId(val);
														},
														options: voices.map((v) => ({
															value: v.id,
															label: v.name,
															sublabel: v.gender ? v.gender : void 0
														}))
													})]
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: ["ElevenLabs Voice ", loadingElevenLabsVoices ? "…" : ""]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: Mic,
															disabled: disabled || generatingVoice,
															ariaLabel: "Select ElevenLabs multilingual voice",
															value: elevenLabsVoiceA,
															onChange: (val) => {
																triggerHaptic("tap");
																setElevenLabsVoiceA(val);
															},
															options: elevenLabsVoices.map((v) => ({
																value: v.id,
																label: v.name,
																sublabel: v.tone
															}))
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Delivery Style"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															fullWidth: true,
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice,
															ariaLabel: "Select Amharic delivery pacing style",
															value: amharicDeliveryStyle,
															onChange: (val) => {
																triggerHaptic("tap");
																const nextStyle = val;
																setAmharicDeliveryStyle(nextStyle);
																const preset = AMHARIC_DELIVERY_STYLES.find((s) => s.id === nextStyle);
																if (preset) setAmharicStability(preset.recommendedStability);
															},
															options: AMHARIC_DELIVERY_STYLES.map((st) => ({
																value: st.id,
																label: st.label,
																sublabel: st.hint
															}))
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 space-y-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between gap-2 text-[11px]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-[#08246B] dark:text-white",
																children: "Voice Stability"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
																children: [
																	Math.round(amharicStability * 100),
																	"%",
																	amharicStability >= .3 && amharicStability <= .45 ? " · Sweet Spot" : ""
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "range",
															"aria-label": "ElevenLabs voice stability for Amharic expressiveness",
															min: .25,
															max: .75,
															step: .01,
															disabled: disabled || generatingVoice,
															value: amharicStability,
															onChange: (e) => setAmharicStability(Number(e.target.value)),
															className: "w-full accent-[#FF6A00] cursor-pointer"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "30%–45% gives warmer, expressive speech."
														})
													]
												})]
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-expanded": amharicScriptOpen,
											onClick: () => {
												triggerHaptic("tap");
												setAmharicScriptOpen((v) => !v);
											},
											className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Narration Script"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "block text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														scriptLang === "am" ? "Pure Fidel" : "English",
														" ·",
														" ",
														matchedSceneLines ? `${matchedSceneLines.length}/${selectedFeatureIds.length} scenes` : `${scriptText.trim().length} chars`
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: amharicScriptOpen ? "Hide" : "Expand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 14,
													className: `transition-transform ${amharicScriptOpen ? "rotate-180" : ""}`
												})]
											})]
										}), amharicScriptOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: disabled || generatingVoice,
																onClick: () => {
																	triggerHaptic("tap");
																	scriptManuallyEditedRef.current = false;
																	setAddisLang("am");
																	setScriptLang("am");
																	setScriptText(buildAutoPromoScript(selectedFeatureIds, "am"));
																},
																className: `text-[11px] font-semibold ${scriptLang === "am" ? "text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B]"}`,
																children: "Auto-fill Amharic"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[#DDE4EA] dark:text-[var(--dark-border)]",
																children: "|"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: disabled || generatingVoice,
																onClick: () => {
																	triggerHaptic("tap");
																	scriptManuallyEditedRef.current = false;
																	setScriptLang("en");
																	setScriptText(buildAutoPromoScript(selectedFeatureIds, "en"));
																},
																className: `text-[11px] font-semibold ${scriptLang === "en" ? "text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B]"}`,
																children: "English"
															})
														]
													}), matchedSceneLines && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [!amharicFullEditor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																triggerHaptic("tap");
																if (selectedFeatureIds.every((id) => expandedAmharicScenes[id])) setExpandedAmharicScenes({});
																else {
																	const next = {};
																	selectedFeatureIds.forEach((id) => {
																		next[id] = true;
																	});
																	setExpandedAmharicScenes(next);
																}
															},
															className: "text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap",
															children: selectedFeatureIds.every((id) => expandedAmharicScenes[id]) ? "Collapse all" : "Expand all"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																triggerHaptic("tap");
																setAmharicFullEditor((v) => !v);
															},
															className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap",
															children: amharicFullEditor ? "Scene view" : "Full text"
														})]
													})]
												}),
												scriptLang === "am" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 min-w-0",
														children: [amharicProvider === "addis" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
															compact: true,
															variant: "inset",
															icon: SlidersVertical,
															disabled: disabled || generatingVoice,
															ariaLabel: "Choose Amharic pacing style",
															value: amharicDeliveryStyle,
															onChange: (val) => {
																triggerHaptic("tap");
																const nextStyle = val;
																setAmharicDeliveryStyle(nextStyle);
																const preset = AMHARIC_DELIVERY_STYLES.find((s) => s.id === nextStyle);
																if (preset) setAmharicStability(preset.recommendedStability);
															},
															options: AMHARIC_DELIVERY_STYLES.map((st) => ({
																value: st.id,
																label: st.label,
																sublabel: st.hint
															}))
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: disabled || generatingVoice || !scriptText.trim(),
															onClick: () => {
																triggerHaptic("tap");
																scriptManuallyEditedRef.current = true;
																const polished = polishAmharicForExpressiveTts(scriptText, amharicDeliveryStyle);
																setScriptText(polished);
																onNotify("Polished Amharic script to pure Fidel.", "success");
															},
															className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-[11px] font-semibold text-white whitespace-nowrap transition-colors",
															children: "Polish Fidel"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: disabled || !scriptText.trim(),
														onClick: async () => {
															triggerHaptic("tap");
															const ssml = buildAmharicSsml(scriptText, amharicDeliveryStyle);
															try {
																if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") await navigator.clipboard.writeText(ssml);
																setCopiedSsml(true);
																onNotify("Copied Amharic SSML.", "success");
																window.setTimeout(() => setCopiedSsml(false), 1800);
															} catch {
																onNotify("Could not copy SSML automatically.");
															}
														},
														className: "min-h-[32px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors",
														children: [copiedSsml ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
															size: 12,
															className: "text-[#059669]"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 12 }), copiedSsml ? "Copied" : "Copy SSML"]
													})]
												}),
												matchedSceneLines && !amharicFullEditor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-1.5",
													children: selectedFeatureIds.map((sceneId, idx) => {
														const meta = scenes?.find((s) => s.id === sceneId);
														const indexLabel = meta?.indexLabel ?? String(idx + 1).padStart(2, "0");
														const titleLabel = meta?.shortTitle ?? `Scene ${idx + 1}`;
														const lineVal = matchedSceneLines[idx] ?? "";
														const isSceneOpen = Boolean(expandedAmharicScenes[sceneId]);
														const updateSceneLine = (nextLine) => {
															scriptManuallyEditedRef.current = true;
															const sanitized = nextLine.replace(/\r?\n/g, " ");
															const nextLines = matchedSceneLines.map((l, i) => i === idx ? sanitized : l);
															setScriptText(nextLines.join("\n"));
														};
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																"aria-expanded": isSceneOpen,
																onClick: () => {
																	triggerHaptic("tap");
																	setExpandedAmharicScenes((prev) => ({
																		...prev,
																		[sceneId]: !prev[sceneId]
																	}));
																},
																className: "w-full min-h-[38px] px-2.5 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "min-w-0 flex-1 flex flex-col items-start gap-0.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words",
																		children: [
																			indexLabel,
																			". ",
																			titleLabel
																		]
																	}), !isSceneOpen && lineVal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
																		children: lineVal
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
																	size: 14,
																	className: `shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${isSceneOpen ? "rotate-180 text-[#FF6A00]" : ""}`
																})]
															}), isSceneOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "p-2.5 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
																	rows: 2,
																	maxLength: 400,
																	disabled: disabled || generatingVoice,
																	value: lineVal,
																	onChange: (e) => updateSceneLine(e.target.value),
																	placeholder: "የዚህን ክፍል ማብራሪያ እዚህ ይጻፉ...",
																	className: "w-full p-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11.5px] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center justify-between gap-1.5",
																	children: [scriptLang === "am" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "flex flex-wrap items-center gap-1",
																		children: [
																			{
																				label: "+ ፣",
																				token: "፣ "
																			},
																			{
																				label: "+ ።",
																				token: "። "
																			},
																			{
																				label: "+ ...",
																				token: "... "
																			},
																			{
																				label: "+ !",
																				token: "! "
																			},
																			{
																				label: "+ ?",
																				token: "? "
																			}
																		].map((cue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			disabled: disabled || generatingVoice,
																			onClick: () => updateSceneLine(lineVal.trim() ? `${lineVal.trimEnd()} ${cue.token.trim()}` : cue.token.trim()),
																			className: "px-2 py-0.5 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
																			children: cue.label
																		}, cue.label))
																	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center gap-2",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			onClick: () => {
																				triggerHaptic("tap");
																				onJumpToScene?.(sceneId);
																			},
																			className: "text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
																			children: "Preview"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			disabled: disabled || generatingVoice,
																			onClick: () => {
																				triggerHaptic("tap");
																				const freshLine = buildAutoPromoScript([sceneId], scriptLang);
																				updateSceneLine(freshLine);
																			},
																			className: "text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]",
																			children: "Reset"
																		})]
																	})]
																})]
															})]
														}, sceneId);
													})
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													ref: addisTextareaRef,
													rows: 6,
													maxLength: 2500,
													disabled: disabled || generatingVoice,
													value: scriptText,
													onChange: (e) => {
														scriptManuallyEditedRef.current = true;
														setScriptText(e.target.value);
													},
													placeholder: "የቪዲዮውን ማብራሪያ እዚህ ይጻፉ...",
													className: "w-full p-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
												}), scriptLang === "am" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															triggerHaptic("tap");
															setShowAmharicTools((v) => !v);
														},
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center gap-1 transition-colors",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
															size: 13,
															className: `transition-transform ${showAmharicTools ? "rotate-180" : ""}`
														}), showAmharicTools ? "Hide pacing marks" : "Pacing marks (፣ ። ... ! ?)"]
													}), showAmharicTools && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "flex flex-wrap items-center gap-1.5",
														children: [
															{
																label: "+ ፣ Breath",
																token: "፣ "
															},
															{
																label: "+ ። Drop",
																token: "። "
															},
															{
																label: "+ ... Pause",
																token: "... "
															},
															{
																label: "+ ! Energy",
																token: "! "
															},
															{
																label: "+ ? Pitch",
																token: "? "
															}
														].map((cue) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: disabled || generatingVoice,
															onClick: () => {
																triggerHaptic("tap");
																scriptManuallyEditedRef.current = true;
																const el = addisTextareaRef.current;
																if (el && typeof el.selectionStart === "number") {
																	const start = el.selectionStart;
																	const end = el.selectionEnd ?? start;
																	const next = `${scriptText.slice(0, start)}${cue.token}${scriptText.slice(end)}`;
																	setScriptText(next);
																	window.requestAnimationFrame(() => {
																		el.focus();
																		const pos = start + cue.token.length;
																		el.setSelectionRange(pos, pos);
																	});
																} else setScriptText((prev) => `${prev}${cue.token}`);
															},
															className: "px-2 py-1 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
															children: cue.label
														}, cue.label))
													})]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 text-[10.5px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: matchedSceneLines ? "font-semibold text-[#059669] dark:text-[#34D399]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: matchedSceneLines ? `Synced to ${matchedSceneLines.length} scenes` : "Freeform timing"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: [scriptText.trim().length, " / 2500"]
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-end gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: disabled || generatingVoice || !scriptText.trim(),
											onClick: () => void handleGenerateAddisVoice(),
											className: "w-full sm:w-auto min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors",
											children: [generatingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
												size: 14,
												className: "animate-spin"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
												name: "fi-rr-waveform-path",
												className: "text-[14px] text-[#FF6A00]"
											}), generatingVoice ? generatingPart ? `${generatingPart.kind} ${generatingPart.current}/${generatingPart.total}${generatingSeconds > 0 ? ` · ${generatingSeconds}s` : "..."}` : generatingSeconds > 0 ? `Generating Voice... ${generatingSeconds}s` : "Generating Voice..." : matchedSceneLines ? amharicProvider === "elevenlabs" ? `Generate Expressive Amharic (${matchedSceneLines.length} Scenes)` : `Generate Synced Voice (${matchedSceneLines.length} Scenes)` : amharicProvider === "elevenlabs" ? "Generate ElevenLabs Amharic" : "Generate Addis AI Voice"]
										})
									})
								]
							}),
							voiceTab === "mic" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: recordingMic ? `Recording... ${String(Math.floor(micSeconds / 60)).padStart(2, "0")}:${String(micSeconds % 60).padStart(2, "0")}` : "Record your own voiceover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Speak in Amharic or English — mixed automatically on export."
									})]
								}), recordingMic ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleStopMicRecording,
									className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 13 }), "Stop"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled,
									onClick: () => void handleStartMicRecording(),
									className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 14 }), "Record"]
								})]
							}),
							voiceTab === "upload" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled,
								onClick: () => voiceFileRef.current?.click(),
								className: "w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "Choose Voiceover File (MP3, WAV, M4A)"]
							}),
							voiceError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-2.5 py-2 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-[#DC2626] dark:text-[#F28B82] leading-relaxed break-words",
									children: voiceError
								}), voiceErrorReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowErrorReport((prev) => !prev),
											className: "text-[10.5px] font-semibold text-[#08246B] dark:text-white underline underline-offset-2",
											children: showErrorReport ? "Hide developer error details" : "View full error details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleCopyErrorReport(),
											className: "min-h-[28px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors",
											children: [copiedErrorReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 12,
												className: "text-[#10B981]"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 12 }), copiedErrorReport ? "Copied" : "Copy for Developers"]
										})]
									}), showErrorReport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "max-h-48 overflow-auto rounded-lg bg-white/90 dark:bg-[var(--dark-canvas)] border border-[#EF4444]/25 p-2 text-[10px] font-mono leading-relaxed text-[#08246B] dark:text-[var(--dark-text-secondary)] whitespace-pre-wrap break-all select-all",
										children: voiceErrorReport
									})]
								})]
							}),
							narrationBuffer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
												children: narrationLabel || "Voice Narration"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: isSceneSyncedVoice ? `${selectedFeatureIds.length} scenes synced · ${videoDurationSec.toFixed(1)}s` : `Voice ${narrationBuffer.duration.toFixed(1)}s · Video ${videoDurationSec.toFixed(1)}s`
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled,
												onClick: handleToggleVoicePreview,
												"aria-label": previewingVoice ? "Stop voice preview" : "Play voice preview",
												className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center",
												children: previewingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 13 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled,
												onClick: () => {
													setVoicePreviewBlob(null);
													onClearNarration();
												},
												"aria-label": "Remove narration",
												className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] hover:text-[#EF4444] flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
												children: "Voice Vol"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												"aria-label": "Narration volume",
												min: .2,
												max: 1.25,
												step: .05,
												disabled,
												value: narrationVolume,
												onChange: (e) => onNarrationVolumeChange(Number(e.target.value)),
												className: "flex-1 accent-[#FF6A00] cursor-pointer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] w-9 text-right",
												children: [Math.round(narrationVolume * 100), "%"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center justify-between gap-2 pt-1 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)] text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: syncVideoToVoice,
												disabled,
												onChange: (e) => onSyncVideoToVoiceChange(e.target.checked),
												className: "rounded border-[#DDE4EA] accent-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-[#08246B] dark:text-white",
												children: "Sync video timing to voice"
											})]
										}), syncVideoToVoice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10.5px] font-semibold text-[#059669] dark:text-[#34D399] shrink-0",
											children: isSceneSyncedVoice ? "Per-scene locked" : "Duration synced"
										})]
									}),
									narrationOverflows && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#FF6A00]",
										children: [
											"Voice is longer than the fixed video (",
											videoDurationSec.toFixed(0),
											"s) — turn on Sync video timing to voice so the end isn't clipped."
										]
									})
								]
							})
						]
					})
				]
			})
		]
	});
}
// src/lib/promoStoryRenderer.ts
var SANS$1 = "\"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif";
var MONO$1 = "\"JetBrains Mono\", ui-monospace, monospace";
function drawStoryOutcomeCtaScreen(h, opts) {
	const { ctx, sx, sy, sw, sh, u, p, tSec, gestureH, palette, ctaText, socialHandle, showEndCardQr, qrMatrix, qrLabel, drawQrCode, clamp01, easeOutCubic, easeOutBack, roundRectPath, drawFittedLine, drawWrappedBlock } = h;
	const hasQr = Boolean(showEndCardQr && qrMatrix && drawQrCode);
	const bg = ctx.createLinearGradient(sx, sy, sx, sy + sh);
	bg.addColorStop(0, "#08246B");
	bg.addColorStop(1, "#051238");
	ctx.fillStyle = bg;
	ctx.fillRect(sx, sy, sw, sh);
	const cx = sx + sw / 2;
	const introP = easeOutCubic(clamp01(p / .28));
	const checkPop = easeOutBack(clamp01((p - .08) / .24));
	const badgeR = u * (hasQr ? .084 : .115) * Math.max(.2, checkPop);
	const badgeY = sy + sh * (hasQr ? .15 : .22);
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, badgeY, badgeR, 0, Math.PI * 2);
	ctx.fillStyle = opts.accentColor;
	ctx.fill();
	ctx.strokeStyle = "#FFFFFF";
	ctx.lineWidth = Math.max(3, u * .01);
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	ctx.beginPath();
	ctx.moveTo(cx - badgeR * .34, badgeY + badgeR * .02);
	ctx.lineTo(cx - badgeR * .08, badgeY + badgeR * .28);
	ctx.lineTo(cx + badgeR * .38, badgeY - badgeR * .24);
	ctx.stroke();
	ctx.restore();
	ctx.save();
	ctx.globalAlpha *= introP;
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	ctx.fillStyle = "#FFB37A";
	drawFittedLine(ctx, opts.eyebrow, cx, badgeY + u * (hasQr ? .105 : .145), sw * .84, 700, u * .028, MONO$1);
	ctx.fillStyle = "#FFFFFF";
	drawFittedLine(ctx, opts.headline, cx, badgeY + u * (hasQr ? .15 : .195), sw * .86, 800, u * (hasQr ? .048 : .052), SANS$1);
	const cardW = sw * .86;
	const cardH = u * (hasQr ? .23 : .265);
	const cardX = cx - cardW / 2;
	const cardY = badgeY + u * (hasQr ? .228 : .29) + (1 - introP) * u * .04;
	roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(u * .042));
	ctx.fillStyle = "rgba(255,255,255,0.09)";
	ctx.fill();
	ctx.strokeStyle = "rgba(255,255,255,0.18)";
	ctx.lineWidth = 1.4;
	ctx.stroke();
	ctx.fillStyle = "#FFFFFF";
	drawFittedLine(ctx, opts.highlightValue, cx, cardY + u * (hasQr ? .032 : .04), cardW - u * .08, 800, u * (hasQr ? .04 : .044), SANS$1);
	ctx.fillStyle = "#93C5FD";
	drawFittedLine(ctx, opts.highlightSub, cx, cardY + u * (hasQr ? .09 : .105), cardW - u * .08, 600, u * .028, MONO$1);
	ctx.fillStyle = "rgba(226,232,240,0.84)";
	ctx.font = `500 ${Math.round(u * .027)}px ${SANS$1}`;
	drawWrappedBlock(ctx, opts.detailLine, cx, cardY + u * (hasQr ? .135 : .155), cardW - u * .08, Math.round(u * .038), 2);
	const btnY = sy + sh - gestureH - u * .27;
	if (hasQr && qrMatrix && drawQrCode) {
		const qrReveal = easeOutCubic(clamp01((p - .18) / .24));
		if (qrReveal > .02) {
			const gapTop = cardY + cardH + u * .032;
			const gapBottom = btnY - u * .032;
			const availH = Math.max(u * .36, gapBottom - gapTop);
			const qrBoxSize = Math.min(u * .44, Math.max(u * .28, availH - u * .11));
			const qrBlockH = qrBoxSize + u * .095;
			const qrTopY = gapTop + Math.max(0, (availH - qrBlockH) / 2) + (1 - qrReveal) * u * .025;
			ctx.save();
			ctx.globalAlpha *= qrReveal;
			drawQrCode(ctx, qrMatrix, cx - qrBoxSize / 2, qrTopY, qrBoxSize);
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = "#FFB37A";
			drawFittedLine(ctx, "SCAN TO DOWNLOAD", cx, qrTopY + qrBoxSize + u * .024, sw * .82, 700, u * .024, MONO$1);
			if (qrLabel) {
				ctx.fillStyle = "rgba(226,232,240,0.85)";
				drawFittedLine(ctx, qrLabel, cx, qrTopY + qrBoxSize + u * .056, sw * .82, 600, u * .025, MONO$1);
			}
			ctx.restore();
		}
	}
	const ctaP = easeOutCubic(clamp01((p - .26) / .24));
	if (ctaP > .01) {
		ctx.save();
		ctx.globalAlpha *= ctaP;
		const pulse = 1 + Math.sin(tSec * 5) * .018;
		const btnW = sw * .82;
		const btnH = u * .13;
		const btnX = cx - btnW / 2;
		ctx.translate(cx, btnY + btnH / 2);
		ctx.scale(pulse, pulse);
		ctx.translate(-cx, -(btnY + btnH / 2));
		roundRectPath(ctx, btnX, btnY, btnW, btnH, Math.round(u * .034));
		ctx.fillStyle = palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, ctaText.trim() || `Download v1.0.9 for Android`, cx, btnY + btnH / 2, btnW - 20, 800, u * .038, SANS$1);
		ctx.restore();
		if (socialHandle.trim()) {
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = "rgba(226,232,240,0.78)";
			drawFittedLine(ctx, socialHandle.trim(), cx, sy + sh - gestureH - u * .115, sw * .84, 600, u * .03, MONO$1);
		}
	}
	ctx.restore();
	const navCy = sy + sh - gestureH * .52;
	const strokeW = Math.max(1.4, u * .0042);
	ctx.save();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.58)";
	ctx.lineWidth = strokeW;
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const recX = sx + sw * .24;
	const recH = u * .026;
	const recGap = u * .01;
	for (let i = -1; i <= 1; i += 1) {
		const lx = recX + i * recGap;
		ctx.beginPath();
		ctx.moveTo(lx, navCy - recH / 2);
		ctx.lineTo(lx, navCy + recH / 2);
		ctx.stroke();
	}
	ctx.beginPath();
	ctx.arc(sx + sw * .5, navCy, u * .0135, 0, Math.PI * 2);
	ctx.stroke();
	const backX = sx + sw * .76;
	const backW = u * .011;
	const backH = u * .024;
	ctx.beginPath();
	ctx.moveTo(backX + backW * .5, navCy - backH / 2);
	ctx.lineTo(backX - backW * .5, navCy);
	ctx.lineTo(backX + backW * .5, navCy + backH / 2);
	ctx.stroke();
	ctx.restore();
}
function renderStorySceneContent(sceneId, h) {
	const { ctx, sx, sy, sw, sh, u, p, tSec, statusH, palette, clamp01, easeOutCubic, easeOutBack, roundRectPath, drawFittedLine, drawWrappedBlock, drawCallDirectionIcon, drawTouchPointer, computeTouchMotion, drawPhoneAppChrome, drawBottomNavAndGesture, drawBottomSheet } = h;
	if (sceneId === "story_interview_call") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Recent Calls",
			pageSub: "Monday · 2:15 PM · SIM 1 Active",
			subTabs: [
				"All (12)",
				"Work",
				"Scheduled"
			],
			activeSubTabFloat: 0,
			bellCount: 1
		});
		const heroH = Math.round(u * .34);
		const cardY = bodyY + (1 - easeOutCubic(clamp01(p / .24))) * u * .04;
		roundRectPath(ctx, bodyX, cardY, bodyW, heroH, Math.round(u * .04));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 2;
		ctx.stroke();
		const avR = u * .054;
		const avX = bodyX + u * .036 + avR;
		const avY = cardY + u * .085;
		ctx.beginPath();
		ctx.arc(avX, avY, avR, 0, Math.PI * 2);
		ctx.fillStyle = palette.navy;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "HR", avX, avY, avR * 1.6, 800, u * .034, SANS$1);
		const tx = avX + avR + u * .028;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Ethio Tech HR", tx, cardY + u * .038, bodyW * .56, 800, u * .038, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "+251 11 662 4400 · SIM 1 · 3m 12s", tx, cardY + u * .088, bodyW * .64, 500, u * .024, MONO$1);
		const noteY = cardY + u * .145;
		const noteH = u * .088;
		roundRectPath(ctx, bodyX + u * .032, noteY, bodyW - u * .064, noteH, Math.round(u * .022));
		ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.16)";
		ctx.fill();
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "“Final Job Interview — Next Tuesday 10:00 AM”", bodyX + u * .052, noteY + noteH * .32, bodyW - u * .1, 700, u * .026, SANS$1);
		const tapped = p > .62;
		const btnY = cardY + heroH - u * .095;
		const btnH = u * .072;
		roundRectPath(ctx, bodyX + u * .032, btnY, bodyW - u * .064, btnH, Math.round(u * .022));
		ctx.fillStyle = tapped ? palette.emerald : palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, tapped ? "Opening Call Scheduler…" : "Schedule Interview Reminder", bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * .12, 800, u * .03, SANS$1);
		const others = [{
			name: "Mom (እማዬ)",
			sub: "Incoming · 11:40 AM · 4m 05s",
			type: "incoming"
		}, {
			name: "Dawit Bekele",
			sub: "Outgoing · 09:22 AM · 1m 48s",
			type: "outgoing"
		}];
		let ry = cardY + heroH + u * .034;
		const rowH = u * .115;
		others.forEach((row) => {
			roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * .028));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 1;
			ctx.stroke();
			drawCallDirectionIcon(ctx, row.type, bodyX + u * .055, ry + rowH / 2, u * .032, row.type === "incoming" ? palette.emerald : palette.blue);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, row.name, bodyX + u * .105, ry + rowH * .2, bodyW * .72, 700, u * .032, SANS$1);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, row.sub, bodyX + u * .105, ry + rowH * .57, bodyW * .74, 500, u * .023, MONO$1);
			ry += rowH + u * .022;
		});
		drawBottomNavAndGesture("Calls");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, ry + u * .06, bodyX + bodyW * .52, btnY + btnH / 2, .26, .56, .88);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_interview_schedule") {
		drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Schedule Call",
			pageSub: "Hidar 2019 EC · Call Reminders",
			bellCount: 1
		});
		drawBottomNavAndGesture("Calendar");
		const sheetP = easeOutCubic(clamp01(p / .24));
		const saved = p > .68;
		let saveBtnCenter = {
			x: sx + sw / 2,
			y: sy + sh * .82
		};
		drawBottomSheet(sheetP, sh * .72, (rect) => {
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "NEW SCHEDULED CALL", rect.x, rect.y, rect.w, 700, u * .024, MONO$1);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Ethio Tech HR", rect.x, rect.y + u * .038, rect.w, 800, u * .046, SANS$1);
			const fields = [{
				label: "DATE",
				value: "Next Tuesday · Hidar 22 EC (Dec 1)"
			}, {
				label: "TIME",
				value: "10:00 AM (EAT) · 15 min early alert"
			}];
			let fy = rect.y + u * .115;
			fields.forEach((f) => {
				const fh = u * .115;
				roundRectPath(ctx, rect.x, fy, rect.w, fh, Math.round(u * .026));
				ctx.fillStyle = palette.elevatedBg;
				ctx.fill();
				ctx.strokeStyle = palette.cardBorder;
				ctx.lineWidth = 1;
				ctx.stroke();
				ctx.fillStyle = palette.textSecondary;
				drawFittedLine(ctx, f.label, rect.x + u * .032, fy + u * .02, rect.w - u * .064, 700, u * .022, MONO$1);
				ctx.fillStyle = palette.textPrimary;
				drawFittedLine(ctx, f.value, rect.x + u * .032, fy + u * .056, rect.w - u * .064, 700, u * .03, SANS$1);
				fy += fh + u * .026;
			});
			const noteText = "Final interview call — bring CV & portfolio";
			const typedCount = Math.floor(clamp01((p - .18) / .34) * 43);
			const visibleNote = noteText.slice(0, typedCount) + (p < .56 && Math.floor(tSec * 4) % 2 === 0 ? "|" : "");
			const noteH = u * .13;
			roundRectPath(ctx, rect.x, fy, rect.w, noteH, Math.round(u * .026));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = 1.5;
			ctx.stroke();
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "CALL NOTE", rect.x + u * .032, fy + u * .02, rect.w - u * .064, 700, u * .022, MONO$1);
			ctx.fillStyle = palette.textPrimary;
			ctx.font = `600 ${Math.round(u * .028)}px ${SANS$1}`;
			drawWrappedBlock(ctx, visibleNote, rect.x + u * .032, fy + u * .054, rect.w - u * .064, Math.round(u * .036), 2);
			fy += noteH + u * .036;
			const btnH = u * .098;
			roundRectPath(ctx, rect.x, fy, rect.w, btnH, Math.round(u * .028));
			ctx.fillStyle = saved ? palette.emerald : palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, saved ? "Interview Reminder Saved ✓" : "Save Call Reminder", rect.x + rect.w / 2, fy + btnH / 2, rect.w - u * .06, 800, u * .034, SANS$1);
			saveBtnCenter = {
				x: rect.x + rect.w / 2,
				y: fy + btnH / 2
			};
		});
		const touch = computeTouchMotion(p, sx + sw * .78, sy + sh * .52, saveBtnCenter.x, saveBtnCenter.y, .46, .64, .92);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_interview_saved") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Tuesday · 9:45 AM",
			pageSub: "Hidar 22, 2019 EC · Scheduled Calls",
			bellCount: 1
		});
		const connected = p > .54;
		const cardH = u * .22;
		roundRectPath(ctx, bodyX, bodyY + u * .18, bodyW, cardH, Math.round(u * .034));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.2;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Today’s Schedule", bodyX + u * .036, bodyY + u * .21, bodyW - u * .072, 800, u * .034, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "10:00 AM · Ethio Tech HR (Final Interview)", bodyX + u * .036, bodyY + u * .265, bodyW - u * .072, 600, u * .027, SANS$1);
		ctx.fillStyle = palette.emerald;
		drawFittedLine(ctx, "15 min early reminder triggered ✓", bodyX + u * .036, bodyY + u * .315, bodyW - u * .072, 700, u * .025, MONO$1);
		drawBottomNavAndGesture("Calendar");
		const bannerDrop = easeOutBack(clamp01(p / .22));
		const bW = sw - u * .07;
		const bH = u * .19;
		const bX = sx + u * .035;
		const bY = sy + statusH + u * .02 - (1 - bannerDrop) * bH;
		roundRectPath(ctx, bX, bY, bW, bH, Math.round(u * .036));
		ctx.fillStyle = "#08246B";
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = "#FFB37A";
		drawFittedLine(ctx, "CALL REMINDER · IN 15 MIN", bX + u * .036, bY + u * .024, bW * .65, 800, u * .022, MONO$1);
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "Final Interview · Ethio Tech HR", bX + u * .036, bY + u * .06, bW - u * .072, 800, u * .034, SANS$1);
		const callBtnW = u * .24;
		const callBtnH = u * .062;
		const callBtnX = bX + bW - callBtnW - u * .032;
		const callBtnY = bY + bH - callBtnH - u * .024;
		roundRectPath(ctx, callBtnX, callBtnY, callBtnW, callBtnH, Math.round(u * .018));
		ctx.fillStyle = connected ? palette.emerald : palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, connected ? "Calling…" : "Call Now", callBtnX + callBtnW / 2, callBtnY + callBtnH / 2, callBtnW - 10, 800, u * .025, SANS$1);
		ctx.textAlign = "left";
		ctx.fillStyle = "rgba(226,232,240,0.82)";
		drawFittedLine(ctx, "10:00 AM · Bring CV & portfolio", bX + u * .036, callBtnY + callBtnH / 2, bW - callBtnW - u * .09, 500, u * .024, SANS$1);
		drawBottomSheet(easeOutCubic(clamp01((p - .5) / .22)), sh * .5, (rect) => {
			const cx = rect.x + rect.w / 2;
			const ringY = rect.y + u * .13;
			const pulse = tSec * 1.4 % 1;
			ctx.beginPath();
			ctx.arc(cx, ringY, u * (.08 + pulse * .06), 0, Math.PI * 2);
			ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - pulse) * .55})`;
			ctx.lineWidth = 3;
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(cx, ringY, u * .078, 0, Math.PI * 2);
			ctx.fillStyle = palette.emerald;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "HR", cx, ringY, u * .11, 800, u * .044, SANS$1);
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Ethio Tech HR", cx, ringY + u * .105, rect.w, 800, u * .044, SANS$1);
			const callSec = Math.max(1, Math.floor((p - .52) * 18));
			ctx.fillStyle = palette.emerald;
			drawFittedLine(ctx, `Connected · 00:${String(callSec).padStart(2, "0")} · On Time ✓`, cx, ringY + u * .165, rect.w, 700, u * .03, MONO$1);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "“Good morning! Ready for my final interview.”", cx, ringY + u * .22, rect.w, 500, u * .026, SANS$1);
		});
		const touch = computeTouchMotion(p, sx + sw * .5, sy + sh * .55, callBtnX + callBtnW / 2, callBtnY + callBtnH / 2, .22, .46, .66);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_interview_cta") {
		drawStoryOutcomeCtaScreen(h, {
			eyebrow: "INTERVIEW SAVED · ON TIME",
			headline: "Schedule Every Big Call",
			highlightValue: "Ethio Tech HR · Completed ✓",
			highlightSub: "15-min early alert · Dual EC/GC calendar",
			detailLine: "Lock in job interviews, client callbacks, and family calls privately on your phone.",
			accentColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_birthday_alert") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Today · Hidar 15 EC",
			pageSub: "Morning 8:00 AM · 1 Birthday Today",
			bellCount: 1
		});
		const tapped = p > .62;
		const cardY = bodyY + (1 - easeOutBack(clamp01(p / .25))) * u * .06;
		const cardH = u * .42;
		roundRectPath(ctx, bodyX, cardY, bodyW, cardH, Math.round(u * .044));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 2;
		ctx.stroke();
		roundRectPath(ctx, bodyX, cardY, bodyW, u * .13, Math.round(u * .042));
		ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.18)";
		ctx.fill();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, "8:00 AM BIRTHDAY REMINDER", bodyX + u * .038, cardY + u * .028, bodyW - u * .076, 800, u * .024, MONO$1);
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Today is Dawit Bekele’s Birthday!", bodyX + u * .038, cardY + u * .068, bodyW - u * .076, 800, u * .036, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "Close Friend · Hidar 15 EC (Nov 24)", bodyX + u * .038, cardY + u * .16, bodyW - u * .076, 600, u * .027, SANS$1);
		drawFittedLine(ctx, "Last talked 3 days ago · 48 calls together", bodyX + u * .038, cardY + u * .205, bodyW - u * .076, 500, u * .024, MONO$1);
		const btnY = cardY + cardH - u * .115;
		const btnH = u * .084;
		const halfW = (bodyW - u * .092) / 2;
		roundRectPath(ctx, bodyX + u * .034, btnY, halfW, btnH, Math.round(u * .024));
		ctx.fillStyle = tapped ? palette.emerald : palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, tapped ? "Opening Wish…" : "Send Wish", bodyX + u * .034 + halfW / 2, btnY + btnH / 2, halfW - 10, 800, u * .03, SANS$1);
		const callX = bodyX + u * .058 + halfW;
		roundRectPath(ctx, callX, btnY, halfW, btnH, Math.round(u * .024));
		ctx.fillStyle = palette.elevatedBg;
		ctx.fill();
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Call Dawit", callX + halfW / 2, btnY + btnH / 2, halfW - 10, 700, u * .03, SANS$1);
		drawBottomNavAndGesture("Calendar");
		const touch = computeTouchMotion(p, bodyX + bodyW * .72, cardY + cardH + u * .12, bodyX + u * .034 + halfW / 2, btnY + btnH / 2, .28, .56, .88);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_birthday_compose") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Birthday Wish Composer",
			pageSub: "To: Dawit Bekele (Close Friend)",
			subTabs: ["አማርኛ", "English"],
			activeSubTabFloat: 0,
			bellCount: 1
		});
		const msg = "መልካም ልደት ዳዊት! ረጅም ዕድሜ፣ ጤና እና ስኬት እመኝልሃለሁ።";
		const typedLen = Math.floor(clamp01((p - .08) / .44) * 41);
		const shown = msg.slice(0, typedLen) + (p < .56 && Math.floor(tSec * 4) % 2 === 0 ? "|" : "");
		const boxH = u * .3;
		roundRectPath(ctx, bodyX, bodyY, bodyW, boxH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 1.8;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, "WARM AMHARIC TEMPLATE", bodyX + u * .036, bodyY + u * .028, bodyW - u * .072, 700, u * .022, MONO$1);
		ctx.fillStyle = palette.textPrimary;
		ctx.font = `700 ${Math.round(u * .034)}px ${SANS$1}`;
		drawWrappedBlock(ctx, shown, bodyX + u * .036, bodyY + u * .075, bodyW - u * .072, Math.round(u * .05), 4);
		const shareY = bodyY + boxH + u * .036;
		const shareH = u * .095;
		const sent = p > .7;
		const btnW = (bodyW - u * .024) / 2;
		roundRectPath(ctx, bodyX, shareY, btnW, shareH, Math.round(u * .026));
		ctx.fillStyle = sent ? palette.emerald : "#229ED9";
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, sent ? "Sent ✓" : "Telegram", bodyX + btnW / 2, shareY + shareH / 2, btnW - 12, 800, u * .032, SANS$1);
		roundRectPath(ctx, bodyX + btnW + u * .024, shareY, btnW, shareH, Math.round(u * .026));
		ctx.fillStyle = palette.elevatedBg;
		ctx.fill();
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "WhatsApp / SMS", bodyX + btnW + u * .024 + btnW / 2, shareY + shareH / 2, btnW - 12, 700, u * .028, SANS$1);
		drawBottomNavAndGesture("Calendar");
		const touch = computeTouchMotion(p, bodyX + bodyW * .72, shareY + shareH + u * .1, bodyX + btnW / 2, shareY + shareH / 2, .46, .66, .92);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_birthday_sent") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Birthday Greeted",
			pageSub: "Dawit Bekele · 8:02 AM · First to Wish",
			bellCount: 0
		});
		const c1H = u * .21;
		roundRectPath(ctx, bodyX, bodyY, bodyW, c1H, Math.round(u * .036));
		ctx.fillStyle = palette.emerald;
		ctx.fill();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "Wish Delivered via Telegram ✓", bodyX + u * .038, bodyY + u * .038, bodyW - u * .076, 800, u * .036, SANS$1);
		ctx.fillStyle = "rgba(255,255,255,0.88)";
		drawFittedLine(ctx, "“መልካም ልደት ዳዊት! ረጅም ዕድሜና ጤና…”", bodyX + u * .038, bodyY + u * .098, bodyW - u * .076, 600, u * .027, SANS$1);
		drawFittedLine(ctx, "Sent at 8:02 AM · +50 PTS Greeter Streak", bodyX + u * .038, bodyY + u * .145, bodyW - u * .076, 600, u * .023, MONO$1);
		const replyP = easeOutBack(clamp01((p - .26) / .28));
		if (replyP > .01) {
			const rY = bodyY + c1H + u * .04 + (1 - replyP) * u * .05;
			const rH = u * .26;
			ctx.save();
			ctx.globalAlpha *= clamp01(replyP);
			roundRectPath(ctx, bodyX, rY, bodyW, rH, Math.round(u * .036));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 1.4;
			ctx.stroke();
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "DAWIT BEKELE REPLIED · JUST NOW", bodyX + u * .038, rY + u * .03, bodyW - u * .076, 800, u * .022, MONO$1);
			ctx.fillStyle = palette.textPrimary;
			ctx.font = `700 ${Math.round(u * .033)}px ${SANS$1}`;
			drawWrappedBlock(ctx, "“Wow thank you brother!! You remembered first before everyone else!”", bodyX + u * .038, rY + u * .075, bodyW - u * .076, Math.round(u * .046), 3);
			ctx.restore();
		}
		drawBottomNavAndGesture("Calendar");
		return;
	}
	if (sceneId === "story_birthday_cta") {
		drawStoryOutcomeCtaScreen(h, {
			eyebrow: "8:00 AM BIRTHDAY ALERTS",
			headline: "Remember Every Friend",
			highlightValue: "Dawit Bekele · Greeted ✓",
			highlightSub: "Dual EC/GC dates · Amharic & English wishes",
			detailLine: "Save birthdays once and send heartfelt greetings in one tap every single year.",
			accentColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_emergency_panic") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Quick Carrier & Safety",
			pageSub: "11:18 PM · Offline Ready · Ethiopia",
			subTabs: [
				"SIM Usage",
				"USSD",
				"Emergency"
			],
			activeSubTabFloat: easeOutCubic(clamp01((p - .56) / .22)) * 2,
			bellCount: 0
		});
		const cardH = u * .34;
		const pulseBorder = .65 + Math.sin(tSec * 7) * .35;
		roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * .04));
		ctx.fillStyle = palette.isLightShell ? "#FEF2F2" : "rgba(239,68,68,0.16)";
		ctx.fill();
		ctx.strokeStyle = `rgba(239, 68, 68, ${pulseBorder})`;
		ctx.lineWidth = 2.4;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.danger;
		drawFittedLine(ctx, "URGENT HELP · WORKS OFFLINE", bodyX + u * .038, bodyY + u * .034, bodyW - u * .076, 800, u * .024, MONO$1);
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Ethiopian Emergency Hotlines", bodyX + u * .038, bodyY + u * .076, bodyW - u * .076, 800, u * .04, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "991 Police · 907 Ambulance · 939 Fire · 905 Power", bodyX + u * .038, bodyY + u * .136, bodyW - u * .076, 600, u * .025, SANS$1);
		const btnY = bodyY + cardH - u * .115;
		const btnH = u * .086;
		roundRectPath(ctx, bodyX + u * .036, btnY, bodyW - u * .072, btnH, Math.round(u * .026));
		ctx.fillStyle = palette.danger;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "Open Emergency Dialer", bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * .12, 800, u * .032, SANS$1);
		const noteY = bodyY + cardH + u * .038;
		roundRectPath(ctx, bodyX, noteY, bodyW, u * .13, Math.round(u * .03));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "No internet needed", bodyX + u * .036, noteY + u * .028, bodyW - u * .072, 700, u * .03, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "Verified Addis Ababa & national toll-free codes.", bodyX + u * .036, noteY + u * .072, bodyW - u * .072, 500, u * .024, SANS$1);
		drawBottomNavAndGesture("Usage");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, noteY + u * .08, bodyX + bodyW * .5, btnY + btnH / 2, .24, .52, .86);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.danger
		});
		return;
	}
	if (sceneId === "story_emergency_dial") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Emergency Hotlines",
			pageSub: "Tap any service to dial immediately",
			bellCount: 0
		});
		const hotlines = [
			{
				code: "991",
				title: "Federal Police",
				am: "ፌዴራል ፖሊስ · 24/7",
				color: palette.navy
			},
			{
				code: "907",
				title: "Ambulance / Red Cross",
				am: "አምቡላንስ · Emergency Medical",
				color: palette.danger
			},
			{
				code: "939",
				title: "Fire & Rescue",
				am: "እሳት እና ድንገተኛ አደጋ",
				color: palette.accent
			},
			{
				code: "905",
				title: "Electric Utility",
				am: "የኢትዮጵያ ኤሌክትሪክ አገልግሎት",
				color: palette.blue
			}
		];
		let ry = bodyY;
		const rowH = u * .132;
		let ambCenter = {
			x: bodyX + bodyW / 2,
			y: ry + rowH * 1.5
		};
		const tappedAmb = p > .6;
		hotlines.forEach((item, idx) => {
			const isAmb = item.code === "907";
			roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * .03));
			ctx.fillStyle = isAmb && tappedAmb ? "#FEF2F2" : palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = isAmb && tappedAmb ? palette.danger : palette.cardBorder;
			ctx.lineWidth = isAmb && tappedAmb ? 2.4 : 1.1;
			ctx.stroke();
			const pillW = u * .155;
			const pillH = rowH * .66;
			roundRectPath(ctx, bodyX + u * .026, ry + (rowH - pillH) / 2, pillW, pillH, Math.round(u * .022));
			ctx.fillStyle = item.color;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, item.code, bodyX + u * .026 + pillW / 2, ry + rowH / 2, pillW - 8, 800, u * .038, MONO$1);
			const tx = bodyX + u * .048 + pillW;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, item.title, tx, ry + rowH * .2, bodyW - pillW - u * .18, 800, u * .033, SANS$1);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, item.am, tx, ry + rowH * .56, bodyW - pillW - u * .18, 500, u * .024, SANS$1);
			ctx.textAlign = "right";
			ctx.textBaseline = "middle";
			ctx.fillStyle = isAmb ? palette.danger : palette.accent;
			drawFittedLine(ctx, "CALL", bodyX + bodyW - u * .032, ry + rowH / 2, u * .11, 800, u * .024, MONO$1);
			if (idx === 1) ambCenter = {
				x: bodyX + bodyW * .62,
				y: ry + rowH / 2
			};
			ry += rowH + u * .024;
		});
		drawBottomNavAndGesture("Usage");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, bodyY + rowH * 3.4, ambCenter.x, ambCenter.y, .24, .56, .9);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.danger
		});
		return;
	}
	if (sceneId === "story_emergency_connected") {
		drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Emergency Hotlines",
			pageSub: "Direct 1-Tap Native Call",
			bellCount: 0
		});
		drawBottomNavAndGesture("Usage");
		const connected = p > .42;
		drawBottomSheet(easeOutCubic(clamp01(p / .22)), sh * .66, (rect) => {
			const cx = rect.x + rect.w / 2;
			const ringY = rect.y + u * .19;
			const ringColor = connected ? palette.emerald : palette.danger;
			for (let k = 0; k < 2; k += 1) {
				const wave = (tSec * 1.3 + k * .5) % 1;
				ctx.beginPath();
				ctx.arc(cx, ringY, u * (.095 + wave * .095), 0, Math.PI * 2);
				ctx.strokeStyle = connected ? `rgba(16, 185, 129, ${(1 - wave) * .55})` : `rgba(239, 68, 68, ${(1 - wave) * .55})`;
				ctx.lineWidth = 3;
				ctx.stroke();
			}
			ctx.beginPath();
			ctx.arc(cx, ringY, u * .095, 0, Math.PI * 2);
			ctx.fillStyle = ringColor;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "907", cx, ringY, u * .14, 800, u * .056, MONO$1);
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Ambulance · አምቡላንስ", cx, ringY + u * .135, rect.w, 800, u * .044, SANS$1);
			const sec = Math.max(1, Math.floor((p - .42) * 14));
			ctx.fillStyle = ringColor;
			drawFittedLine(ctx, connected ? `Connected · 00:${String(sec).padStart(2, "0")} · Help Dispatched ✓` : "Dialing 907 Toll-Free…", cx, ringY + u * .198, rect.w, 800, u * .029, MONO$1);
			const boxY = ringY + u * .265;
			const boxH = u * .135;
			roundRectPath(ctx, rect.x, boxY, rect.w, boxH, Math.round(u * .03));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Connected in 2 seconds — Zero searching", cx, boxY + u * .032, rect.w - u * .06, 700, u * .029, SANS$1);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "24/7 Ethiopian Red Cross & Emergency Medical", cx, boxY + u * .078, rect.w - u * .06, 500, u * .024, SANS$1);
		});
		return;
	}
	if (sceneId === "story_emergency_cta") {
		drawStoryOutcomeCtaScreen(h, {
			eyebrow: "EMERGENCY DIALER · OFFLINE",
			headline: "Help Always 1 Tap Away",
			highlightValue: "991 · 907 · 939 · 905",
			highlightSub: "Verified Ethiopian shortcodes · Works offline",
			detailLine: "Keep every critical emergency number ready inside Call Analyzer - ETH.",
			accentColor: palette.danger
		});
		return;
	}
	if (sceneId === "story_selam_quiet") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Quiet Contacts",
			pageSub: "Selam’s Circle · People You Miss Calling",
			subTabs: [
				"Quiet (3)",
				"Callbacks",
				"Weekly Goal"
			],
			activeSubTabFloat: 0,
			bellCount: 3
		});
		const cardH = u * .34;
		const tapped = p > .62;
		roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * .04));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 2;
		ctx.stroke();
		const avR = u * .056;
		const avX = bodyX + u * .038 + avR;
		const avY = bodyY + u * .09;
		ctx.beginPath();
		ctx.arc(avX, avY, avR, 0, Math.PI * 2);
		ctx.fillStyle = "#08246B";
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "MT", avX, avY, avR * 1.6, 800, u * .036, SANS$1);
		const tx = avX + avR + u * .028;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Meron Tadesse", tx, bodyY + u * .042, bodyW * .58, 800, u * .038, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "University Friend · AAU Classmate", tx, bodyY + u * .092, bodyW * .64, 600, u * .025, SANS$1);
		const alertY = bodyY + u * .155;
		const alertH = u * .072;
		roundRectPath(ctx, bodyX + u * .034, alertY, bodyW - u * .068, alertH, Math.round(u * .02));
		ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.16)";
		ctx.fill();
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, "45 days quiet · Usually every 14 days", bodyX + u * .052, alertY + alertH * .28, bodyW - u * .1, 800, u * .025, MONO$1);
		const btnY = bodyY + cardH - u * .094;
		const btnH = u * .07;
		roundRectPath(ctx, bodyX + u * .034, btnY, bodyW - u * .068, btnH, Math.round(u * .022));
		ctx.fillStyle = tapped ? palette.emerald : palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, tapped ? "Opening Meron’s Rhythm…" : "Reconnect with Meron", bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * .12, 800, u * .03, SANS$1);
		const r2Y = bodyY + cardH + u * .03;
		const r2H = u * .12;
		roundRectPath(ctx, bodyX, r2Y, bodyW, r2H, Math.round(u * .028));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Uncle Girma (አጎቴ)", bodyX + u * .036, r2Y + u * .024, bodyW * .65, 700, u * .031, SANS$1);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "21 days quiet · Usually every 10 days", bodyX + u * .036, r2Y + u * .068, bodyW * .8, 500, u * .023, MONO$1);
		drawBottomNavAndGesture("Calls");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, r2Y + r2H * .6, bodyX + bodyW * .5, btnY + btnH / 2, .26, .56, .88);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_selam_insight") {
		drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Quiet Contacts",
			pageSub: "Selam’s Friendship Rhythm",
			bellCount: 3
		});
		drawBottomNavAndGesture("Calls");
		const sheetP = easeOutCubic(clamp01(p / .24));
		const calling = p > .66;
		let callBtnCenter = {
			x: sx + sw / 2,
			y: sy + sh * .8
		};
		drawBottomSheet(sheetP, sh * .68, (rect) => {
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "UNIVERSITY FRIEND · AAU", rect.x, rect.y, rect.w, 800, u * .023, MONO$1);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Meron Tadesse", rect.x, rect.y + u * .038, rect.w, 800, u * .048, SANS$1);
			const tileY = rect.y + u * .115;
			const gap = u * .02;
			const tileW = (rect.w - gap * 2) / 3;
			const tileH = u * .135;
			[
				{
					k: "QUIET FOR",
					v: "45 Days",
					c: palette.accent
				},
				{
					k: "USUAL PACE",
					v: "14 Days",
					c: palette.blue
				},
				{
					k: "ALL TIME",
					v: "64 Calls",
					c: palette.emerald
				}
			].forEach((tile, idx) => {
				const tx = rect.x + idx * (tileW + gap);
				roundRectPath(ctx, tx, tileY, tileW, tileH, Math.round(u * .026));
				ctx.fillStyle = palette.elevatedBg;
				ctx.fill();
				ctx.textAlign = "center";
				ctx.textBaseline = "top";
				ctx.fillStyle = palette.textSecondary;
				drawFittedLine(ctx, tile.k, tx + tileW / 2, tileY + u * .024, tileW - 8, 700, u * .019, MONO$1);
				ctx.fillStyle = tile.c;
				drawFittedLine(ctx, tile.v, tx + tileW / 2, tileY + u * .064, tileW - 8, 800, u * .032, MONO$1);
			});
			const msgY = tileY + tileH + u * .032;
			const msgH = u * .135;
			roundRectPath(ctx, rect.x, msgY, rect.w, msgH, Math.round(u * .028));
			ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.14)";
			ctx.fill();
			ctx.textAlign = "left";
			ctx.fillStyle = palette.textPrimary;
			ctx.font = `600 ${Math.round(u * .029)}px ${SANS$1}`;
			drawWrappedBlock(ctx, "You and Meron used to catch up every 2 weeks. A quick 5-minute hello goes a long way.", rect.x + u * .034, msgY + u * .026, rect.w - u * .068, Math.round(u * .04), 3);
			const btnY = msgY + msgH + u * .036;
			const btnH = u * .098;
			roundRectPath(ctx, rect.x, btnY, rect.w, btnH, Math.round(u * .028));
			ctx.fillStyle = calling ? palette.emerald : palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, calling ? "Calling Meron Now…" : "Call Meron Now", rect.x + rect.w / 2, btnY + btnH / 2, rect.w - u * .06, 800, u * .034, SANS$1);
			callBtnCenter = {
				x: rect.x + rect.w / 2,
				y: btnY + btnH / 2
			};
		});
		const touch = computeTouchMotion(p, sx + sw * .78, sy + sh * .5, callBtnCenter.x, callBtnCenter.y, .38, .62, .92);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_selam_reconnect") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Reconnected!",
			pageSub: "Selam & Meron · Friendship Restored",
			bellCount: 0
		});
		const mins = Math.min(28, Math.max(1, Math.round(easeOutCubic(clamp01(p / .62)) * 28)));
		const finished = p > .65;
		const cardH = u * .34;
		roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * .04));
		ctx.fillStyle = palette.emerald;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "top";
		ctx.fillStyle = "rgba(255,255,255,0.88)";
		drawFittedLine(ctx, finished ? "CATCH-UP COMPLETE ✓" : "CONNECTED · CATCHING UP", bodyX + bodyW / 2, bodyY + u * .036, bodyW - u * .06, 800, u * .024, MONO$1);
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "Meron Tadesse", bodyX + bodyW / 2, bodyY + u * .082, bodyW - u * .06, 800, u * .048, SANS$1);
		drawFittedLine(ctx, `${String(mins).padStart(2, "0")}:14 min`, bodyX + bodyW / 2, bodyY + u * .155, bodyW - u * .06, 800, u * .056, MONO$1);
		ctx.fillStyle = "rgba(255,255,255,0.92)";
		drawFittedLine(ctx, "“Selam!! I missed you so much! Tell me everything!”", bodyX + bodyW / 2, bodyY + u * .252, bodyW - u * .07, 600, u * .025, SANS$1);
		const gY = bodyY + cardH + u * .036;
		roundRectPath(ctx, bodyX, gY, bodyW, u * .175, Math.round(u * .032));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = finished ? palette.emerald : palette.cardBorder;
		ctx.lineWidth = finished ? 2 : 1.2;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Weekly Reconnect Goal", bodyX + u * .036, gY + u * .028, bodyW * .65, 800, u * .032, SANS$1);
		ctx.textAlign = "right";
		ctx.fillStyle = finished ? palette.emerald : palette.accent;
		drawFittedLine(ctx, finished ? "3 / 3 Done ✓" : "2 / 3", bodyX + bodyW - u * .036, gY + u * .028, bodyW * .3, 800, u * .03, MONO$1);
		const barX = bodyX + u * .036;
		const barY = gY + u * .095;
		const barW = bodyW - u * .072;
		const barH = u * .028;
		const prog = .66 + easeOutCubic(clamp01((p - .45) / .3)) * .34;
		roundRectPath(ctx, barX, barY, barW, barH, barH / 2);
		ctx.fillStyle = palette.elevatedBg;
		ctx.fill();
		roundRectPath(ctx, barX, barY, barW * prog, barH, barH / 2);
		ctx.fillStyle = finished ? palette.emerald : palette.accent;
		ctx.fill();
		drawBottomNavAndGesture("Calls");
		return;
	}
	if (sceneId === "story_selam_cta") {
		drawStoryOutcomeCtaScreen(h, {
			eyebrow: "QUIET CONTACTS · SMART NUDGES",
			headline: "Keep Friendships Alive",
			highlightValue: "Selam + Meron · Reconnected ✓",
			highlightSub: "45 days quiet → 28-minute catch-up",
			detailLine: "Private on-device rhythm reminders so busy weeks never break real friendships.",
			accentColor: palette.emerald
		});
		return;
	}
	if (sceneId === "story_holiday_calendar") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Tahsas 2019 EC · ታኅሣሥ",
			pageSub: "Dec 2026 – Jan 2027 · Ethiopian Holidays",
			bellCount: 2
		});
		const cardH = u * .56;
		roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * .038));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.2;
		ctx.stroke();
		const days = [
			"M",
			"T",
			"W",
			"T",
			"F",
			"S",
			"S"
		];
		const pad = u * .028;
		const colW = (bodyW - pad * 2) / 7;
		days.forEach((d, idx) => {
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, d, bodyX + pad + colW * (idx + .5), bodyY + u * .042, colW, 700, u * .022, MONO$1);
		});
		const selected29 = p > .56;
		let day29Center = {
			x: bodyX + bodyW * .5,
			y: bodyY + u * .42
		};
		const startRowY = bodyY + u * .075;
		const rowStep = u * .092;
		for (let day = 1; day <= 30; day += 1) {
			const idx = day - 1;
			const col = idx % 7;
			const row = Math.floor(idx / 7);
			const cx = bodyX + pad + colW * (col + .5);
			const cy = startRowY + row * rowStep + rowStep * .42;
			const is27 = day === 27;
			const is29 = day === 29;
			if (is29) day29Center = {
				x: cx,
				y: cy
			};
			const active = is29 && selected29 || is27 && !selected29;
			if (active) {
				ctx.beginPath();
				ctx.arc(cx, cy, colW * .42, 0, Math.PI * 2);
				ctx.fillStyle = palette.accent;
				ctx.fill();
			} else if (is29) {
				ctx.beginPath();
				ctx.arc(cx, cy, colW * .42, 0, Math.PI * 2);
				ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.22)";
				ctx.fill();
			}
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = active ? "#FFFFFF" : is29 ? palette.accent : palette.textPrimary;
			drawFittedLine(ctx, String(day), cx, cy - u * .005, colW, active || is29 ? 800 : 600, u * .026, MONO$1);
			if (is29) {
				ctx.beginPath();
				ctx.arc(cx, cy + colW * .28, 3, 0, Math.PI * 2);
				ctx.fillStyle = active ? "#FFFFFF" : palette.emerald;
				ctx.fill();
			}
		}
		const legY = bodyY + cardH + u * .028;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, selected29 ? "Tahsas 29 EC · Genna (ገና) Selected" : "Upcoming: Tahsas 29 EC · Genna (Jan 7)", bodyX + u * .01, legY, bodyW, 700, u * .027, SANS$1);
		drawBottomNavAndGesture("Calendar");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, bodyY + u * .16, day29Center.x, day29Center.y, .22, .52, .88);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_holiday_detail") {
		drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Tahsas 29, 2019 EC",
			pageSub: "Ethiopian Public Holiday",
			bellCount: 2
		});
		drawBottomNavAndGesture("Calendar");
		const sheetP = easeOutCubic(clamp01(p / .24));
		const openingWish = p > .66;
		let wishBtnCenter = {
			x: sx + sw / 2,
			y: sy + sh * .8
		};
		drawBottomSheet(sheetP, sh * .68, (rect) => {
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.emerald;
			drawFittedLine(ctx, "PUBLIC HOLIDAY · IN 2 DAYS", rect.x, rect.y, rect.w, 800, u * .023, MONO$1);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Genna · የገና በዓል", rect.x, rect.y + u * .04, rect.w, 800, u * .048, SANS$1);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "Tahsas 29, 2019 EC · January 7, 2027 GC", rect.x, rect.y + u * .104, rect.w, 600, u * .026, MONO$1);
			const listY = rect.y + u * .165;
			const listH = u * .24;
			roundRectPath(ctx, rect.x, listY, rect.w, listH, Math.round(u * .03));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "PEOPLE TO GREET (5)", rect.x + u * .032, listY + u * .024, rect.w - u * .064, 700, u * .022, MONO$1);
			[
				"Mom (እማዬ) · Family",
				"Dawit Bekele · Close Friend",
				"Meron Tadesse · University"
			].forEach((person, idx) => {
				ctx.fillStyle = palette.textPrimary;
				drawFittedLine(ctx, `✓  ${person}`, rect.x + u * .032, listY + u * .068 + idx * u * .052, rect.w - u * .064, 600, u * .028, SANS$1);
			});
			const btnY = listY + listH + u * .042;
			const btnH = u * .098;
			roundRectPath(ctx, rect.x, btnY, rect.w, btnH, Math.round(u * .028));
			ctx.fillStyle = openingWish ? palette.emerald : palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, openingWish ? "Opening Wish Composer…" : "Send Holiday Wishes", rect.x + rect.w / 2, btnY + btnH / 2, rect.w - u * .06, 800, u * .034, SANS$1);
			wishBtnCenter = {
				x: rect.x + rect.w / 2,
				y: btnY + btnH / 2
			};
		});
		const touch = computeTouchMotion(p, sx + sw * .78, sy + sh * .5, wishBtnCenter.x, wishBtnCenter.y, .38, .62, .92);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.accent
		});
		return;
	}
	if (sceneId === "story_holiday_wishes") {
		const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Holiday Wish Composer",
			pageSub: "Genna (ገና) · 5 Loved Ones Selected",
			subTabs: ["አማርኛ", "English"],
			activeSubTabFloat: 0,
			bellCount: 0
		});
		const wish = "እንኳን ለብርሃነ ልደቱ በሰላም አደረሳችሁ! መልካም የገና በዓል ይሁንልዎ።";
		const typedLen = Math.floor(clamp01((p - .06) / .44) * 47);
		const shown = wish.slice(0, typedLen) + (p < .54 && Math.floor(tSec * 4) % 2 === 0 ? "|" : "");
		const boxH = u * .31;
		roundRectPath(ctx, bodyX, bodyY, bodyW, boxH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.accent;
		ctx.lineWidth = 1.8;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.emerald;
		drawFittedLine(ctx, "GENNA HOLIDAY GREETING · AMHARIC", bodyX + u * .036, bodyY + u * .028, bodyW - u * .072, 700, u * .021, MONO$1);
		ctx.fillStyle = palette.textPrimary;
		ctx.font = `700 ${Math.round(u * .034)}px ${SANS$1}`;
		drawWrappedBlock(ctx, shown, bodyX + u * .036, bodyY + u * .074, bodyW - u * .072, Math.round(u * .05), 4);
		const sent = p > .68;
		const btnY = bodyY + boxH + u * .038;
		const btnH = u * .098;
		roundRectPath(ctx, bodyX, btnY, bodyW, btnH, Math.round(u * .028));
		ctx.fillStyle = sent ? palette.emerald : palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, sent ? "Holiday Wishes Sent to 5 Loved Ones ✓" : "Send via Telegram / SMS", bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * .08, 800, u * .031, SANS$1);
		drawBottomNavAndGesture("Calendar");
		const touch = computeTouchMotion(p, bodyX + bodyW * .78, btnY + btnH + u * .1, bodyX + bodyW / 2, btnY + btnH / 2, .44, .64, .92);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.alpha,
			pressProgress: touch.press,
			rippleColor: palette.emerald
		});
		return;
	}
	drawStoryOutcomeCtaScreen(h, {
		eyebrow: "13-MONTH ETHIOPIAN CALENDAR",
		headline: "Calendar & Wishes in 1 App",
		highlightValue: "Enkutatash · Meskel · Genna · Timket",
		highlightSub: "Dual EC/GC dates · Instant Amharic greetings",
		detailLine: "Check every Ethiopian holiday and greet your loved ones without switching apps.",
		accentColor: palette.accent
	});
}
// src/lib/promoSceneRenderer.ts
var SANS = "\"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif";
var MONO = "\"JetBrains Mono\", ui-monospace, monospace";
var APP_TABS = [
	"Calls",
	"Analytics",
	"Usage",
	"Calendar",
	"Settings"
];
function clamp01(v) {
	return Math.max(0, Math.min(1, v));
}
function easeOutCubic(t) {
	const x = clamp01(t);
	return 1 - Math.pow(1 - x, 3);
}
function easeInOutCubic(t) {
	const x = clamp01(t);
	return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function easeOutBack(t) {
	const x = clamp01(t);
	return 1 + 2.45 * Math.pow(x - 1, 3) + 1.45 * Math.pow(x - 1, 2);
}
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function roundRectPath(ctx, x, y, w, h, r) {
	const radius = Math.max(0, Math.min(r, w / 2, h / 2));
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function ellipsizeToWidth(ctx, text, maxWidth) {
	if (maxWidth <= 0) return "";
	if (ctx.measureText(text).width <= maxWidth) return text;
	let trimmed = text;
	while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) trimmed = trimmed.slice(0, -1);
	return `${trimmed.trimEnd()}…`;
}
function wrapTextLines(ctx, text, maxWidth, maxLines) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	const lines = [];
	let current = words[0];
	for (let i = 1; i < words.length; i += 1) {
		const candidate = `${current} ${words[i]}`;
		if (ctx.measureText(candidate).width <= maxWidth) current = candidate;
		else {
			lines.push(ellipsizeToWidth(ctx, current, maxWidth));
			current = words[i];
		}
	}
	lines.push(ellipsizeToWidth(ctx, current, maxWidth));
	if (maxLines && lines.length > maxLines) {
		const kept = lines.slice(0, maxLines);
		const overflowed = [kept[maxLines - 1], ...lines.slice(maxLines)].join(" ");
		kept[maxLines - 1] = ellipsizeToWidth(ctx, overflowed, maxWidth);
		return kept;
	}
	return lines;
}
function drawFittedLine(ctx, text, x, y, maxWidth, weight, fontSize, family, minScale = .62) {
	let activeSize = Math.max(9, Math.round(fontSize));
	const floorSize = Math.max(9, Math.round(fontSize * minScale));
	ctx.font = `${weight} ${activeSize}px ${family}`;
	const measured = ctx.measureText(text).width;
	if (measured > maxWidth && measured > 0) {
		activeSize = Math.max(floorSize, Math.floor(activeSize * (maxWidth / measured)));
		ctx.font = `${weight} ${activeSize}px ${family}`;
	}
	const safeText = ellipsizeToWidth(ctx, text, maxWidth);
	ctx.fillText(safeText, x, y);
	return activeSize;
}
function drawWrappedBlock(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
	const lines = wrapTextLines(ctx, text, maxWidth, maxLines);
	lines.forEach((line, idx) => {
		ctx.fillText(line, x, y + idx * lineHeight);
	});
	return lines.length * lineHeight;
}
/**
* Draws a razor-sharp, 100% scannable QR code directly onto the 2D canvas
* with a crisp white quiet-zone card and integer-snapped high-contrast modules.
*/
function drawQrCodeCanvas(ctx, matrix, x, y, boxSize) {
	const radius = Math.max(8, Math.round(boxSize * .08));
	ctx.save();
	ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
	ctx.shadowBlur = Math.max(8, Math.round(boxSize * .08));
	ctx.shadowOffsetY = Math.max(3, Math.round(boxSize * .025));
	roundRectPath(ctx, x, y, boxSize, boxSize, radius);
	ctx.fillStyle = "#FFFFFF";
	ctx.fill();
	ctx.restore();
	ctx.save();
	roundRectPath(ctx, x, y, boxSize, boxSize, radius);
	ctx.strokeStyle = "rgba(255, 106, 0, 0.45)";
	ctx.lineWidth = Math.max(1.5, boxSize * .012);
	ctx.stroke();
	const innerPad = Math.max(6, Math.round(boxSize * .09));
	const cell = Math.max(24, boxSize - innerPad * 2) / matrix.size;
	const startX = x + innerPad;
	const startY = y + innerPad;
	ctx.fillStyle = "#07132E";
	for (let row = 0; row < matrix.size; row += 1) {
		const ry = startY + row * cell;
		for (let col = 0; col < matrix.size; col += 1) if (matrix.data[row * matrix.size + col]) {
			const rx = startX + col * cell;
			ctx.fillRect(rx, ry, cell + .35, cell + .35);
		}
	}
	ctx.restore();
}
function getActiveSceneProgress(tSec, scenes, totalDurationSec) {
	const safeTotal = Math.max(.5, totalDurationSec);
	const wrapped = (tSec % safeTotal + safeTotal) % safeTotal;
	for (let i = 0; i < scenes.length; i += 1) {
		const s = scenes[i];
		if (wrapped >= s.startSec && wrapped < s.endSec) {
			const dur = Math.max(.1, s.endSec - s.startSec);
			return {
				scene: s,
				sceneIndex: i,
				localT: clamp01((wrapped - s.startSec) / dur)
			};
		}
	}
	return {
		scene: scenes[scenes.length - 1],
		sceneIndex: scenes.length - 1,
		localT: 1
	};
}
function drawNavIcon(ctx, tab, cx, cy, size, color) {
	ctx.save();
	ctx.strokeStyle = color;
	ctx.fillStyle = color;
	ctx.lineWidth = Math.max(1.6, size * .11);
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const r = size * .44;
	if (tab === "Calls") {
		ctx.beginPath();
		ctx.moveTo(cx - r * .72, cy - r * .72);
		ctx.lineTo(cx - r * .22, cy - r * .72);
		ctx.lineTo(cx - r * .1, cy - r * .25);
		ctx.lineTo(cx - r * .35, cy - r * .05);
		ctx.quadraticCurveTo(cx - r * .12, cy + r * .25, cx + r * .1, cy + r * .36);
		ctx.lineTo(cx + r * .28, cy + r * .1);
		ctx.lineTo(cx + r * .74, cy + r * .24);
		ctx.lineTo(cx + r * .74, cy + r * .72);
		ctx.quadraticCurveTo(cx - r * .72, cy + r * .74, cx - r * .72, cy - r * .72);
		ctx.stroke();
	} else if (tab === "Analytics") {
		const bw = r * .34;
		const base = cy + r * .72;
		roundRectPath(ctx, cx - r * .78, base - r * .68, bw, r * .68, 2);
		ctx.fill();
		roundRectPath(ctx, cx - bw / 2, base - r * 1.38, bw, r * 1.38, 2);
		ctx.fill();
		roundRectPath(ctx, cx + r * .78 - bw, base - r * 1, bw, r * 1, 2);
		ctx.fill();
	} else if (tab === "Usage") {
		ctx.beginPath();
		ctx.moveTo(cx - r * .62, cy - r * .8);
		ctx.lineTo(cx + r * .22, cy - r * .8);
		ctx.lineTo(cx + r * .68, cy - r * .34);
		ctx.lineTo(cx + r * .68, cy + r * .8);
		ctx.lineTo(cx - r * .62, cy + r * .8);
		ctx.closePath();
		ctx.stroke();
		roundRectPath(ctx, cx - r * .28, cy - r * .1, r * .56, r * .52, 2);
		ctx.stroke();
	} else if (tab === "Calendar") {
		roundRectPath(ctx, cx - r * .78, cy - r * .62, r * 1.56, r * 1.42, r * .22);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(cx - r * .78, cy - r * .15);
		ctx.lineTo(cx + r * .78, cy - r * .15);
		ctx.moveTo(cx - r * .35, cy - r * .85);
		ctx.lineTo(cx - r * .35, cy - r * .45);
		ctx.moveTo(cx + r * .35, cy - r * .85);
		ctx.lineTo(cx + r * .35, cy - r * .45);
		ctx.stroke();
	} else for (let i = -1; i <= 1; i += 1) {
		const ly = cy + i * r * .52;
		ctx.beginPath();
		ctx.moveTo(cx - r * .78, ly);
		ctx.lineTo(cx + r * .78, ly);
		ctx.stroke();
		const knobX = cx + (i === 0 ? r * .34 : -r * .26);
		ctx.beginPath();
		ctx.arc(knobX, ly, r * .2, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function drawCallDirectionIcon(ctx, kind, cx, cy, size, color) {
	ctx.save();
	ctx.strokeStyle = color;
	ctx.lineWidth = Math.max(1.8, size * .14);
	ctx.lineCap = "round";
	ctx.lineJoin = "round";
	const r = size * .36;
	if (kind === "in") {
		ctx.beginPath();
		ctx.moveTo(cx + r, cy - r);
		ctx.lineTo(cx - r, cy + r);
		ctx.moveTo(cx - r, cy);
		ctx.lineTo(cx - r, cy + r);
		ctx.lineTo(cx, cy + r);
		ctx.stroke();
	} else if (kind === "out") {
		ctx.beginPath();
		ctx.moveTo(cx - r, cy + r);
		ctx.lineTo(cx + r, cy - r);
		ctx.moveTo(cx, cy - r);
		ctx.lineTo(cx + r, cy - r);
		ctx.lineTo(cx + r, cy);
		ctx.stroke();
	} else {
		ctx.beginPath();
		ctx.moveTo(cx - r, cy - r * .3);
		ctx.lineTo(cx, cy + r * .65);
		ctx.lineTo(cx + r, cy - r * .45);
		ctx.moveTo(cx + r * .25, cy - r * .45);
		ctx.lineTo(cx + r, cy - r * .45);
		ctx.lineTo(cx + r, cy + r * .3);
		ctx.stroke();
	}
	ctx.restore();
}
function drawTouchPointer(ctx, x, y, u, opts) {
	if (opts.visibleAlpha <= .01) return;
	ctx.save();
	ctx.globalAlpha *= opts.visibleAlpha;
	if (opts.pressProgress > 0 && opts.pressProgress < 1) {
		const rip = easeOutCubic(opts.pressProgress);
		const ripR = u * (.025 + rip * .095);
		ctx.beginPath();
		ctx.arc(x, y, ripR, 0, Math.PI * 2);
		ctx.strokeStyle = opts.rippleColor;
		ctx.globalAlpha = opts.visibleAlpha * (1 - rip) * .85;
		ctx.lineWidth = Math.max(2, u * .006);
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(x, y, ripR * .62, 0, Math.PI * 2);
		ctx.fillStyle = opts.rippleColor;
		ctx.globalAlpha = opts.visibleAlpha * (1 - rip) * .22;
		ctx.fill();
	}
	const tapDip = opts.pressProgress > 0 && opts.pressProgress < .45 ? Math.sin(opts.pressProgress / .45 * Math.PI) : 0;
	const r = u * .036 * (1 - tapDip * .22);
	ctx.globalAlpha = opts.visibleAlpha * .92;
	ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
	ctx.shadowBlur = u * .025;
	ctx.shadowOffsetY = u * .008;
	ctx.beginPath();
	ctx.arc(x, y, r, 0, Math.PI * 2);
	ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
	ctx.fill();
	ctx.shadowColor = "transparent";
	ctx.lineWidth = Math.max(2, u * .0055);
	ctx.strokeStyle = opts.rippleColor;
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(x, y, r * .34, 0, Math.PI * 2);
	ctx.fillStyle = opts.rippleColor;
	ctx.fill();
	ctx.restore();
}
function computeTouchMotion(localT, startX, startY, targetX, targetY, arriveStart, tapAt, fadeEnd) {
	const moveT = easeInOutCubic(clamp01((localT - arriveStart) / Math.max(.05, tapAt - arriveStart)));
	const x = lerp(startX, targetX, moveT);
	const y = lerp(startY, targetY, moveT);
	const fadeIn = easeOutCubic(clamp01((localT - arriveStart) / .08));
	const fadeOut = 1 - easeOutCubic(clamp01((localT - (fadeEnd - .1)) / .1));
	return {
		x,
		y,
		visibleAlpha: localT >= arriveStart && localT <= fadeEnd ? fadeIn * fadeOut : 0,
		pressProgress: localT >= tapAt ? clamp01((localT - tapAt) / .24) : 0
	};
}
function getScenePromoCopy(id, headline) {
	if (isPromoStorySceneId(id)) return getStoryScenePromoCopy(id, headline);
	if (isPromoShotCraftSceneId(id)) return {
		kicker: "Video ShotCraft",
		title: headline.trim() || "Every Ethiopian call. Mastered.",
		subtitle: "Cinematic motion recipes for Call Analyzer - ETH.",
		bullet1: "Dual-SIM ETC & Safaricom ETB intelligence",
		bullet2: "100% private on-device call analytics"
	};
	if (isPromoExplainerSceneId(id)) return {
		kicker: "Motion Graphics Explainer",
		title: headline.trim() || "Every call. Every Birr.",
		subtitle: "Studio motion graphics for Call Analyzer - ETH.",
		bullet1: "Dual-SIM ETC & Safaricom ETB intelligence",
		bullet2: "100% private on-device call analytics"
	};
	switch (id) {
		case "hook": return {
			kicker: "Built for Ethio Telecom & Safaricom",
			title: headline.trim() || "Know every call. Track every Birr.",
			subtitle: "Live Dual-SIM call analytics, real Birr cost tracking & Ethiopian calendar built in.",
			bullet1: "Auto-detects SIM 1 (ETC) & SIM 2 (Safaricom)",
			bullet2: "100% private on-device call intelligence"
		};
		case "tariffs": return {
			kicker: "Dual-SIM & Voice Bundles",
			title: "Track Every Birr & Bundle Minute",
			subtitle: "Watch per-second & per-minute tariffs update automatically across both SIMs.",
			bullet1: "Live Ethio Telecom & Safaricom ETB spend",
			bullet2: "Remaining voice bundle progress in real time"
		};
		case "topCallers": return {
			kicker: "Top Callers Leaderboard",
			title: "Tap Any Contact for Deep Insights",
			subtitle: "Rank frequent callers by talk time, call count, SIM split, and total Birr.",
			bullet1: "Instant contact sheet with call & wish actions",
			bullet2: "Smart Work, Family & VIP contact tags"
		};
		case "trends": return {
			kicker: "Talk-Time Trends",
			title: "Compare Daily Incoming & Outgoing",
			subtitle: "Spot your busiest days, peak calling hours, and week-over-week shifts.",
			bullet1: "Interactive daily incoming vs outgoing bars",
			bullet2: "Instant peak-hour and spend callouts"
		};
		case "ussd": return {
			kicker: "One-Tap Carrier USSD",
			title: "Dial *804#, *999# & *704# Instantly",
			subtitle: "Check airtime balance, buy packages, or recharge without memorizing codes.",
			bullet1: "Preloaded Ethio Telecom & Safaricom codes",
			bullet2: "Launches native SIM dialer in one tap"
		};
		case "hotlines": return {
			kicker: "Ethiopian Emergency Dialer",
			title: "24/7 Police, Ambulance & Fire Access",
			subtitle: "Reach 991, 907, 939, and utility hotlines in seconds with Amharic labels.",
			bullet1: "Verified national & Addis Ababa shortcodes",
			bullet2: "One-tap direct emergency call confirmation"
		};
		case "streaks": return {
			kicker: "Streaks & Milestones",
			title: "Stay Consistent & Unlock Badges",
			subtitle: "Build daily calling streaks, complete weekly goals, and celebrate milestones.",
			bullet1: "Daily streak tracker tuned to EAT timezone",
			bullet2: "Unlockable Inner Circle & Greeter badges"
		};
		case "calendar": return {
			kicker: "13-Month Ethiopian Calendar",
			title: "Dual EC / GC Dates & Holidays",
			subtitle: "Tap any Ethiopian date to view public holidays, birthdays, and scheduled calls.",
			bullet1: "Authentic Enkutatash to Pagume conversion",
			bullet2: "Color-coded holiday, birthday & call markers"
		};
		case "birthdayWish": return {
			kicker: "Birthday Alerts & Wishes",
			title: "Never Forget a Birthday Again",
			subtitle: "Get 8:00 AM reminders and send Amharic or English wishes in one tap.",
			bullet1: "Morning birthday & Ethiopian holiday alerts",
			bullet2: "Direct share to Telegram, WhatsApp & SMS"
		};
		case "missedReminders": return {
			kicker: "Missed-Call & Quiet Reconnects",
			title: "Follow Up Before Ties Fade",
			subtitle: "Smart 5/7/10-minute callback nudges plus gentle weekly quiet-contact reminders.",
			bullet1: "Saved contacts only · respects quiet hours",
			bullet2: "One-tap callback right from the alert drawer"
		};
		case "reports": return {
			kicker: "Reports & Full Backups",
			title: "Export PDF Charts, CSV & JSON",
			subtitle: "Generate visual PDF statements, spreadsheets, or private full-app backups anytime.",
			bullet1: "Formatted PDF reports with charts & totals",
			bullet2: "Zero-duplicate JSON & CSV restore"
		};
		case "profileSetup": return {
			kicker: `New in v${APP_VERSION} · Profile & Auto Lock`,
			title: "Guided Profile & Auto 5-Min Lock",
			subtitle: "Set Username, Phone, Short BIO & Avatar with instant saving and automatic Fingerprint or PIN lock.",
			bullet1: "Instant local-first profile & avatar saving",
			bullet2: "Auto 5-min Fingerprint lock with PIN fallback"
		};
		case "savedContacts": return {
			kicker: `New in v${APP_VERSION} · Saved Contacts`,
			title: "Compact & Labeled Contact Cards",
			subtitle: "Put Wish, Schedule & Details right up front — pick Compact or Labeled in Appearance.",
			bullet1: "Clean cards with zero import-note clutter",
			bullet2: "Switch Compact icons or Labeled buttons anytime"
		};
		case "privacy": return {
			kicker: "100% On-Device Privacy",
			title: "Protected by Fingerprint & 4-Digit PIN",
			subtitle: "Your call history and contacts never leave your phone. Auto-locks privately after 5 minutes.",
			bullet1: "Auto 5-min Fingerprint or salted PIN lock",
			bullet2: "No cloud tracking of your personal call logs"
		};
	}
}
function renderPromoFrame(params) {
	const { ctx, width: W, height: H, tSec, activeScenes, totalDurationSec, paletteKey, palette, headline, ctaText, socialHandle, logoImage, captionMode = "off", captionLinesByScene, showEndCardQr = false, qrMatrix = null, qrLabel = "" } = params;
	const isLandscape = W > H;
	const isPortrait = H > W;
	const isSquare = !isLandscape && !isPortrait;
	const unit = Math.min(W, H);
	const { scene, sceneIndex, localT } = getActiveSceneProgress(tSec, activeScenes, totalDurationSec);
	if (isPromoShotCraftSceneId(scene.id)) {
		renderShotCraftFrame({
			ctx,
			width: W,
			height: H,
			tSec,
			totalDurationSec,
			sceneId: scene.id,
			sceneIndex,
			sceneCount: activeScenes.length,
			localT,
			isBrightPalette: paletteKey === "bright",
			headline,
			ctaText,
			socialHandle,
			logoImage,
			captionMode,
			captionText: captionLinesByScene?.[scene.id] ?? "",
			showEndCardQr,
			qrMatrix,
			qrLabel
		});
		return;
	}
	if (isPromoExplainerSceneId(scene.id)) {
		renderExplainerFrame({
			ctx,
			width: W,
			height: H,
			tSec,
			totalDurationSec,
			sceneId: scene.id,
			sceneIndex,
			sceneCount: activeScenes.length,
			localT,
			isBrightPalette: paletteKey === "bright",
			headline,
			ctaText,
			socialHandle,
			logoImage,
			captionMode,
			captionText: captionLinesByScene?.[scene.id] ?? "",
			showEndCardQr,
			qrMatrix,
			qrLabel
		});
		return;
	}
	const enter = easeOutCubic(clamp01(localT / .18));
	const exit = 1 - easeInOutCubic(clamp01((localT - .9) / .1));
	const sceneAlpha = sceneIndex === activeScenes.length - 1 ? enter : enter * exit;
	const copy = getScenePromoCopy(scene.id, headline);
	const bgGrad = ctx.createLinearGradient(0, 0, W * .45, H);
	bgGrad.addColorStop(0, palette.bgTop);
	bgGrad.addColorStop(1, palette.bgBottom);
	ctx.fillStyle = bgGrad;
	ctx.fillRect(0, 0, W, H);
	ctx.save();
	ctx.strokeStyle = paletteKey === "bright" ? "rgba(8,36,107,0.035)" : "rgba(255,255,255,0.032)";
	ctx.lineWidth = 1;
	const gridStep = Math.round(unit * .09);
	for (let gx = gridStep; gx < W; gx += gridStep) {
		ctx.beginPath();
		ctx.moveTo(gx, 0);
		ctx.lineTo(gx, H);
		ctx.stroke();
	}
	for (let gy = gridStep; gy < H; gy += gridStep) {
		ctx.beginPath();
		ctx.moveTo(0, gy);
		ctx.lineTo(W, gy);
		ctx.stroke();
	}
	ctx.restore();
	const orbX = W * (isPortrait ? .5 : .72) + Math.sin(tSec * .7) * unit * .03;
	const orbY = H * (isPortrait ? .56 : .46) + Math.cos(tSec * .55) * unit * .025;
	const orbGrad = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, unit * .62);
	orbGrad.addColorStop(0, paletteKey === "bright" ? "rgba(255, 106, 0, 0.14)" : "rgba(255, 106, 0, 0.22)");
	orbGrad.addColorStop(.55, paletteKey === "bright" ? "rgba(8, 36, 107, 0.05)" : "rgba(79, 163, 247, 0.08)");
	orbGrad.addColorStop(1, "rgba(255, 106, 0, 0)");
	ctx.fillStyle = orbGrad;
	ctx.fillRect(0, 0, W, H);
	const padX = Math.round(W * (isPortrait ? .06 : .055));
	const topY = Math.round(H * (isPortrait ? .032 : .045));
	const contentW = W - padX * 2;
	const outerTextColor = paletteKey === "bright" ? "#08246B" : "#FFFFFF";
	const outerSubColor = paletteKey === "bright" ? "#4B5563" : "rgba(226, 232, 240, 0.82)";
	const barW = Math.round(W * (isPortrait ? .28 : .2));
	const barH = Math.max(5, Math.round(unit * .007));
	const barX = W - padX - barW;
	const barY = topY + Math.round(unit * .016);
	ctx.save();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = outerTextColor;
	drawFittedLine(ctx, `${APP_NAME} · v${APP_VERSION}`, padX, barY, barX - padX - 18, 700, Math.round(unit * .023), SANS);
	roundRectPath(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
	ctx.fillStyle = paletteKey === "bright" ? "rgba(8,36,107,0.10)" : "rgba(255,255,255,0.16)";
	ctx.fill();
	const totalProg = clamp01(tSec % totalDurationSec / totalDurationSec);
	roundRectPath(ctx, barX, barY - barH / 2, Math.max(barH, barW * totalProg), barH, barH / 2);
	ctx.fillStyle = palette.accent;
	ctx.fill();
	ctx.restore();
	const isTallPhone = isPortrait && H / W >= 2.05;
	const stageTop = topY + Math.round(unit * (isTallPhone ? .038 : .044));
	const stageH = H - Math.round(H * (isTallPhone ? .042 : isPortrait ? .05 : .072)) - stageTop;
	const SCREEN_HEIGHT_OVER_WIDTH = 2340 / 1080;
	const BEZEL_FRAC = .032;
	const fitRealPhone = (maxW, maxH) => {
		const swFromW = maxW / 1.064;
		const swFromH = maxH / 2.2306666666666666;
		const screenW = Math.max(160, Math.floor(Math.min(swFromW, swFromH)));
		const screenH = Math.round(screenW * SCREEN_HEIGHT_OVER_WIDTH);
		const bezel = Math.max(5, Math.round(screenW * BEZEL_FRAC));
		return {
			screenW,
			screenH,
			bezel,
			outerW: screenW + bezel * 2,
			outerH: screenH + bezel * 2
		};
	};
	let phoneX = 0;
	let phoneY = 0;
	let phoneW = 0;
	let phoneH = 0;
	let sw = 0;
	let sh = 0;
	let bezelPad = 0;
	let copyX = padX;
	let copyY = stageTop;
	let copyW = contentW;
	if (isPortrait) {
		const headlineReserve = Math.round(stageH * (isTallPhone ? .125 : .165));
		copyX = padX;
		copyY = stageTop + Math.round(unit * .006);
		copyW = contentW;
		const availPhoneH = stageH - headlineReserve;
		const fitted = fitRealPhone(Math.round(contentW * (isTallPhone ? .96 : .92)), availPhoneH);
		phoneW = fitted.outerW;
		phoneH = fitted.outerH;
		sw = fitted.screenW;
		sh = fitted.screenH;
		bezelPad = fitted.bezel;
		phoneX = Math.round((W - phoneW) / 2);
		phoneY = stageTop + headlineReserve + Math.round((availPhoneH - phoneH) / 2);
	} else if (isLandscape) {
		const fitted = fitRealPhone(Math.round(W * .34), Math.round(stageH * .96));
		phoneW = fitted.outerW;
		phoneH = fitted.outerH;
		sw = fitted.screenW;
		sh = fitted.screenH;
		bezelPad = fitted.bezel;
		phoneX = W - padX - phoneW - Math.round(W * .045);
		phoneY = stageTop + Math.round((stageH - phoneH) / 2);
		copyX = padX;
		copyW = Math.max(260, phoneX - padX - Math.round(W * .06));
		copyY = stageTop + Math.round(stageH * .18);
	} else {
		const fitted = fitRealPhone(Math.round(W * .44), Math.round(stageH * .96));
		phoneW = fitted.outerW;
		phoneH = fitted.outerH;
		sw = fitted.screenW;
		sh = fitted.screenH;
		bezelPad = fitted.bezel;
		phoneX = W - padX - phoneW - Math.round(W * .015);
		phoneY = stageTop + Math.round((stageH - phoneH) / 2);
		copyX = padX;
		copyW = Math.max(220, phoneX - padX - Math.round(W * .045));
		copyY = stageTop + Math.round(stageH * .14);
	}
	const phoneOffsetY = (1 - enter) * Math.round(unit * .05) + Math.sin(tSec * 1.9) * Math.round(unit * .0035);
	const activePhoneY = phoneY + phoneOffsetY;
	ctx.save();
	ctx.globalAlpha = clamp01(sceneAlpha);
	const copyDrift = (1 - enter) * Math.round(unit * .025);
	if (isPortrait) {
		ctx.textAlign = "center";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, `${scene.indexLabel} · ${copy.kicker}`, W / 2, copyY + copyDrift, copyW, 700, Math.round(unit * .025), SANS);
		const titleSize = Math.round(unit * .048);
		ctx.fillStyle = outerTextColor;
		ctx.font = `800 ${titleSize}px ${SANS}`;
		const usedH = drawWrappedBlock(ctx, copy.title, W / 2, copyY + Math.round(unit * .036) + copyDrift, copyW, Math.round(titleSize * 1.16), 2);
		ctx.fillStyle = outerSubColor;
		drawFittedLine(ctx, copy.subtitle, W / 2, copyY + Math.round(unit * .048) + usedH + copyDrift, copyW * .94, 500, Math.round(unit * .022), SANS);
	} else {
		const cY = copyY + copyDrift;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		if (logoImage) {
			const miniLogo = Math.round(unit * .058);
			roundRectPath(ctx, copyX, cY - miniLogo - Math.round(unit * .026), miniLogo, miniLogo, Math.round(miniLogo * .25));
			ctx.save();
			ctx.clip();
			ctx.drawImage(logoImage, copyX, cY - miniLogo - Math.round(unit * .026), miniLogo, miniLogo);
			ctx.restore();
		}
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, `${scene.indexLabel}. ${copy.kicker}`, copyX, cY, copyW, 700, Math.round(unit * (isSquare ? .024 : .027)), SANS);
		const titleSize = Math.round(unit * (isSquare ? .048 : .056));
		ctx.fillStyle = outerTextColor;
		ctx.font = `800 ${titleSize}px ${SANS}`;
		const usedTitleH = drawWrappedBlock(ctx, copy.title, copyX, cY + Math.round(unit * .04), copyW, Math.round(titleSize * 1.14), 3);
		const subSize = Math.round(unit * (isSquare ? .023 : .026));
		ctx.fillStyle = outerSubColor;
		ctx.font = `500 ${subSize}px ${SANS}`;
		const usedSubH = drawWrappedBlock(ctx, copy.subtitle, copyX, cY + Math.round(unit * .058) + usedTitleH, copyW, Math.round(subSize * 1.42), 3);
		const bulletStartY = cY + Math.round(unit * .088) + usedTitleH + usedSubH;
		const bulletGap = Math.round(unit * .044);
		const bulletSize = Math.round(unit * (isSquare ? .02 : .022));
		[copy.bullet1, copy.bullet2].forEach((bText, bIdx) => {
			const by = bulletStartY + bIdx * bulletGap;
			const bRev = easeOutCubic(clamp01((localT - .14 - bIdx * .12) / .28));
			ctx.save();
			ctx.globalAlpha *= bRev;
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = Math.max(2, unit * .003);
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			const tickX = copyX + 4;
			const tickY = by + bulletSize * .55;
			ctx.beginPath();
			ctx.moveTo(tickX, tickY);
			ctx.lineTo(tickX + bulletSize * .25, tickY + bulletSize * .25);
			ctx.lineTo(tickX + bulletSize * .65, tickY - bulletSize * .28);
			ctx.stroke();
			ctx.fillStyle = outerTextColor;
			drawFittedLine(ctx, bText, copyX + bulletSize * 1.05, by, copyW - bulletSize * 1.1, 600, bulletSize, SANS);
			ctx.restore();
		});
	}
	ctx.restore();
	ctx.save();
	ctx.globalAlpha = clamp01(sceneAlpha);
	const u = sw;
	const frameThick = Math.max(3, Math.round(bezelPad * .48));
	const glassBezel = Math.max(3, bezelPad - frameThick);
	const innerRadius = Math.max(16, Math.round(sw * .092));
	const glassRadius = innerRadius + glassBezel;
	const outerRadius = innerRadius + bezelPad;
	ctx.save();
	ctx.shadowColor = paletteKey === "bright" ? "rgba(8, 36, 107, 0.22)" : "rgba(0, 0, 0, 0.62)";
	ctx.shadowBlur = Math.round(u * .18);
	ctx.shadowOffsetY = Math.round(u * .06);
	roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
	ctx.fillStyle = "#0B0F19";
	ctx.fill();
	ctx.restore();
	ctx.save();
	ctx.shadowColor = paletteKey === "bright" ? "rgba(8, 36, 107, 0.14)" : "rgba(0, 0, 0, 0.42)";
	ctx.shadowBlur = Math.round(u * .045);
	ctx.shadowOffsetY = Math.round(u * .015);
	roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
	ctx.fillStyle = "#111622";
	ctx.fill();
	ctx.restore();
	const sideBtnW = Math.max(3, Math.round(u * .009));
	const drawSideButton = (topFrac, heightFrac) => {
		const bx = phoneX + phoneW - 1;
		const by = activePhoneY + phoneH * topFrac;
		const bh = phoneH * heightFrac;
		const btnGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
		btnGrad.addColorStop(0, "#475569");
		btnGrad.addColorStop(.22, "#CBD5E1");
		btnGrad.addColorStop(.52, "#64748B");
		btnGrad.addColorStop(.85, "#334155");
		btnGrad.addColorStop(1, "#1E293B");
		roundRectPath(ctx, bx, by, sideBtnW, bh, sideBtnW * .45);
		ctx.fillStyle = btnGrad;
		ctx.fill();
	};
	drawSideButton(.205, .115);
	drawSideButton(.355, .062);
	const frameGrad = ctx.createLinearGradient(phoneX, activePhoneY, phoneX + phoneW, activePhoneY + phoneH);
	frameGrad.addColorStop(0, "#525E73");
	frameGrad.addColorStop(.16, "#262E3D");
	frameGrad.addColorStop(.45, "#3A4458");
	frameGrad.addColorStop(.78, "#1B212E");
	frameGrad.addColorStop(1, "#475569");
	roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
	ctx.fillStyle = frameGrad;
	ctx.fill();
	const antH = Math.max(2, Math.round(u * .0055));
	ctx.fillStyle = "rgba(10, 14, 24, 0.55)";
	[.095, .905].forEach((frac) => {
		const ay = activePhoneY + phoneH * frac;
		ctx.fillRect(phoneX, ay, frameThick, antH);
		ctx.fillRect(phoneX + phoneW - frameThick, ay, frameThick, antH);
	});
	const rimGrad = ctx.createLinearGradient(phoneX, activePhoneY, phoneX + phoneW, activePhoneY + phoneH);
	rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.55)");
	rimGrad.addColorStop(.28, "rgba(203, 213, 225, 0.18)");
	rimGrad.addColorStop(.68, "rgba(148, 163, 184, 0.12)");
	rimGrad.addColorStop(1, "rgba(255, 255, 255, 0.32)");
	roundRectPath(ctx, phoneX + .75, activePhoneY + .75, phoneW - 1.5, phoneH - 1.5, outerRadius);
	ctx.strokeStyle = rimGrad;
	ctx.lineWidth = Math.max(1.4, u * .0032);
	ctx.stroke();
	const gx = phoneX + frameThick;
	const gy = activePhoneY + frameThick;
	roundRectPath(ctx, gx, gy, phoneW - frameThick * 2, phoneH - frameThick * 2, glassRadius);
	ctx.fillStyle = "#04060B";
	ctx.fill();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
	ctx.lineWidth = 1;
	ctx.stroke();
	const spkW = Math.round(sw * .145);
	const spkH = Math.max(2, Math.round(glassBezel * .34));
	roundRectPath(ctx, phoneX + (phoneW - spkW) / 2, gy + Math.max(1.5, (glassBezel - spkH) / 2), spkW, spkH, spkH / 2);
	ctx.fillStyle = "#181E2A";
	ctx.fill();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
	ctx.lineWidth = .75;
	ctx.stroke();
	const sx = phoneX + bezelPad;
	const sy = activePhoneY + bezelPad;
	ctx.save();
	roundRectPath(ctx, sx, sy, sw, sh, innerRadius);
	ctx.fillStyle = palette.shellBg;
	ctx.fill();
	ctx.clip();
	const statusH = Math.round(u * .068);
	const statusMidY = sy + statusH * .52;
	const statusTextColor = palette.isLightShell ? "#111827" : "#FFFFFF";
	const statusInverseColor = palette.isLightShell ? "#FFFFFF" : "#0F172A";
	ctx.fillStyle = palette.cardBg;
	ctx.fillRect(sx, sy, sw, statusH);
	const camOuterR = Math.max(4.5, Math.round(u * .017));
	const camCx = sx + sw / 2;
	const camCy = sy + statusH * .5;
	ctx.beginPath();
	ctx.arc(camCx, camCy, camOuterR, 0, Math.PI * 2);
	ctx.fillStyle = "#05070C";
	ctx.fill();
	ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
	ctx.lineWidth = Math.max(.8, u * .0018);
	ctx.stroke();
	const lensR = camOuterR * .54;
	const lensGrad = ctx.createRadialGradient(camCx - lensR * .25, camCy - lensR * .25, lensR * .1, camCx, camCy, lensR);
	lensGrad.addColorStop(0, "#3B82F6");
	lensGrad.addColorStop(.45, "#1E3A8A");
	lensGrad.addColorStop(1, "#020617");
	ctx.beginPath();
	ctx.arc(camCx, camCy, lensR, 0, Math.PI * 2);
	ctx.fillStyle = lensGrad;
	ctx.fill();
	ctx.beginPath();
	ctx.arc(camCx - lensR * .32, camCy - lensR * .32, Math.max(1, lensR * .22), 0, Math.PI * 2);
	ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
	ctx.fill();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = statusTextColor;
	drawFittedLine(ctx, "9:41", sx + u * .072, statusMidY, u * .16, 600, u * .032, SANS);
	const rightEdge = sx + sw - u * .062;
	const batW = Math.round(u * .082);
	const batH = Math.round(u * .035);
	const batX = rightEdge - batW;
	roundRectPath(ctx, batX, statusMidY - batH / 2, batW, batH, batH / 2);
	ctx.fillStyle = statusTextColor;
	ctx.fill();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = statusInverseColor;
	drawFittedLine(ctx, "100", batX + batW / 2, statusMidY + .4, batW - 4, 800, u * .0225, SANS);
	const sigBarW = Math.max(2, u * .0065);
	const sigBarGap = Math.max(1.8, u * .005);
	const sigTotalW = sigBarW * 4 + sigBarGap * 3;
	const sigStartX = batX - u * .018 - sigTotalW;
	const sigMaxH = batH * .86;
	const sigBottomY = statusMidY + sigMaxH / 2;
	const sigHeights = [
		.36,
		.56,
		.78,
		1
	];
	for (let b = 0; b < 4; b += 1) {
		const bh = sigMaxH * sigHeights[b];
		roundRectPath(ctx, sigStartX + b * (sigBarW + sigBarGap), sigBottomY - bh, sigBarW, bh, sigBarW / 2);
		ctx.fillStyle = statusTextColor;
		ctx.fill();
	}
	const wifiCx = sigStartX - u * .029;
	const wifiBaseY = sigBottomY - Math.max(1.2, u * .0025);
	ctx.save();
	ctx.strokeStyle = statusTextColor;
	ctx.lineWidth = Math.max(1.4, u * .0042);
	ctx.lineCap = "round";
	const arcStart = -Math.PI * .76;
	const arcEnd = -Math.PI * .24;
	[
		u * .0115,
		u * .0195,
		u * .0275
	].forEach((r) => {
		ctx.beginPath();
		ctx.arc(wifiCx, wifiBaseY, r, arcStart, arcEnd);
		ctx.stroke();
	});
	ctx.beginPath();
	ctx.arc(wifiCx, wifiBaseY - u * .002, Math.max(1.4, u * .0038), 0, Math.PI * 2);
	ctx.fillStyle = statusTextColor;
	ctx.fill();
	ctx.restore();
	const navH = Math.round(u * .135);
	const gestureH = Math.round(u * .056);
	const navY = sy + sh - navH - gestureH;
	const drawSamsungNavBar = (color) => {
		const cy = sy + sh - gestureH * .52;
		const strokeW = Math.max(1.4, u * .0042);
		ctx.save();
		ctx.strokeStyle = color;
		ctx.lineWidth = strokeW;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		const recX = sx + sw * .24;
		const recH = u * .026;
		const recGap = u * .01;
		for (let i = -1; i <= 1; i += 1) {
			const lx = recX + i * recGap;
			ctx.beginPath();
			ctx.moveTo(lx, cy - recH / 2);
			ctx.lineTo(lx, cy + recH / 2);
			ctx.stroke();
		}
		const homeR = u * .0135;
		ctx.beginPath();
		ctx.arc(sx + sw * .5, cy, homeR, 0, Math.PI * 2);
		ctx.stroke();
		const backX = sx + sw * .76;
		const backW = u * .011;
		const backH = u * .024;
		ctx.beginPath();
		ctx.moveTo(backX + backW * .5, cy - backH / 2);
		ctx.lineTo(backX - backW * .5, cy);
		ctx.lineTo(backX + backW * .5, cy + backH / 2);
		ctx.stroke();
		ctx.restore();
	};
	const drawPhoneAppChrome = (opts) => {
		const appHeaderH = Math.round(u * .115);
		const headerY = sy + statusH;
		ctx.fillStyle = palette.cardBg;
		ctx.fillRect(sx, headerY, sw, appHeaderH);
		ctx.fillStyle = palette.cardBorder;
		ctx.fillRect(sx, headerY + appHeaderH - 1, sw, 1);
		const hPad = Math.round(u * .042);
		const logoS = Math.round(appHeaderH * .62);
		const logoY = headerY + (appHeaderH - logoS) / 2;
		if (logoImage) {
			roundRectPath(ctx, sx + hPad, logoY, logoS, logoS, Math.round(logoS * .26));
			ctx.save();
			ctx.clip();
			ctx.drawImage(logoImage, sx + hPad, logoY, logoS, logoS);
			ctx.restore();
		} else {
			roundRectPath(ctx, sx + hPad, logoY, logoS, logoS, Math.round(logoS * .26));
			ctx.fillStyle = palette.accent;
			ctx.fill();
		}
		const tx = sx + hPad + logoS + Math.round(u * .024);
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, APP_NAME, tx, headerY + appHeaderH * .36, sw * .52, 800, u * .036, SANS);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "Hidar 15, 2019 EC · ኅዳር 15", tx, headerY + appHeaderH * .7, sw * .52, 500, u * .025, MONO);
		const bellS = Math.round(appHeaderH * .56);
		const bellX = sx + sw - hPad - bellS;
		const bellY = headerY + (appHeaderH - bellS) / 2;
		roundRectPath(ctx, bellX, bellY, bellS, bellS, bellS / 2);
		ctx.fillStyle = palette.elevatedBg;
		ctx.fill();
		const bcx = bellX + bellS / 2;
		const bcy = bellY + bellS / 2;
		ctx.strokeStyle = palette.textPrimary;
		ctx.lineWidth = Math.max(1.5, u * .0042);
		ctx.beginPath();
		ctx.arc(bcx, bcy - bellS * .04, bellS * .22, Math.PI, 0);
		ctx.lineTo(bcx + bellS * .26, bcy + bellS * .2);
		ctx.lineTo(bcx - bellS * .26, bcy + bellS * .2);
		ctx.closePath();
		ctx.stroke();
		if ((opts.bellCount ?? 2) > 0) {
			const bDotR = Math.max(5, u * .017);
			ctx.beginPath();
			ctx.arc(bellX + bellS - bDotR * .55, bellY + bDotR * .55, bDotR, 0, Math.PI * 2);
			ctx.fillStyle = palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, String(opts.bellCount ?? 2), bellX + bellS - bDotR * .55, bellY + bDotR * .6, bDotR * 1.8, 800, u * .02, MONO);
		}
		const bPad = Math.round(u * .04);
		let curY = headerY + appHeaderH + Math.round(u * .032);
		const bodyW = sw - bPad * 2;
		if (opts.pageTitle) {
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, opts.pageTitle, sx + bPad, curY, bodyW, 800, u * .046, SANS);
			curY += Math.round(u * .056);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, opts.pageSub, sx + bPad, curY, bodyW, 500, u * .027, SANS);
			curY += Math.round(u * .042);
		}
		const subTabRects = [];
		if (opts.subTabs && opts.subTabs.length > 0) {
			const trackH = Math.round(u * .078);
			roundRectPath(ctx, sx + bPad, curY, bodyW, trackH, Math.round(u * .024));
			ctx.fillStyle = palette.tabTrackBg;
			ctx.fill();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 1.2;
			ctx.stroke();
			const tPad = 3;
			const sW = (bodyW - 6) / opts.subTabs.length;
			const activeFloat = opts.activeSubTabFloat ?? 0;
			const pillX = sx + bPad + tPad + activeFloat * sW;
			roundRectPath(ctx, pillX, curY + tPad, sW, trackH - 6, Math.round(u * .018));
			ctx.fillStyle = palette.accent;
			ctx.fill();
			opts.subTabs.forEach((st, idx) => {
				const txTab = sx + bPad + tPad + idx * sW;
				subTabRects.push({
					x: txTab,
					y: curY + tPad,
					w: sW,
					h: trackH - 6
				});
				const dist = Math.abs(activeFloat - idx);
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillStyle = dist < .5 ? "#FFFFFF" : palette.textSecondary;
				drawFittedLine(ctx, st, txTab + sW / 2, curY + trackH / 2, sW - 6, 700, u * .027, SANS);
			});
			curY += trackH + Math.round(u * .032);
		}
		return {
			bodyX: sx + bPad,
			bodyY: curY,
			bodyW,
			bodyH: Math.max(80, navY - curY - Math.round(u * .026)),
			subTabRects,
			headerBottomY: headerY + appHeaderH
		};
	};
	const drawBottomNavAndGesture = (activeTab) => {
		ctx.fillStyle = palette.cardBg;
		ctx.fillRect(sx, navY, sw, navH + gestureH);
		ctx.fillStyle = palette.cardBorder;
		ctx.fillRect(sx, navY, sw, 1);
		const tabW = sw / APP_TABS.length;
		APP_TABS.forEach((tab, idx) => {
			const cx = sx + idx * tabW + tabW / 2;
			const isAct = tab === activeTab;
			if (isAct) {
				const indW = tabW * .68;
				const indH = navH * .44;
				roundRectPath(ctx, cx - indW / 2, navY + navH * .1, indW, indH, indH / 2);
				ctx.fillStyle = palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.18)";
				ctx.fill();
			}
			const iconColor = isAct ? palette.accent : palette.textSecondary;
			drawNavIcon(ctx, tab, cx, navY + navH * .32, u * .044, iconColor);
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = iconColor;
			drawFittedLine(ctx, tab, cx, navY + navH * .77, tabW - 4, isAct ? 700 : 600, u * .024, SANS);
		});
		drawSamsungNavBar(palette.isLightShell ? "rgba(17, 24, 39, 0.42)" : "rgba(255, 255, 255, 0.55)");
	};
	const drawBottomSheet = (progress, sheetH, renderSheetBody) => {
		if (progress <= .01) return;
		const p = easeOutCubic(progress);
		ctx.fillStyle = `rgba(6, 12, 26, ${.46 * p})`;
		ctx.fillRect(sx, sy + statusH, sw, sh - statusH);
		const actualY = sy + sh - sheetH * p;
		ctx.save();
		roundRectPath(ctx, sx, actualY, sw, sheetH + 24, Math.round(u * .062));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.clip();
		const hW = sw * .16;
		const hH = Math.max(3.5, u * .011);
		roundRectPath(ctx, sx + (sw - hW) / 2, actualY + u * .026, hW, hH, hH / 2);
		ctx.fillStyle = palette.cardBorder;
		ctx.fill();
		const sp = Math.round(u * .046);
		renderSheetBody({
			x: sx + sp,
			y: actualY + u * .056,
			w: sw - sp * 2,
			h: sheetH - u * .08 - gestureH
		});
		ctx.restore();
	};
	if (isPromoStorySceneId(scene.id)) renderStorySceneContent(scene.id, {
		ctx,
		sx,
		sy,
		sw,
		sh,
		u,
		p: localT,
		tSec,
		statusH,
		gestureH,
		palette,
		ctaText,
		socialHandle,
		showEndCardQr,
		qrMatrix,
		qrLabel,
		drawQrCode: drawQrCodeCanvas,
		clamp01,
		easeOutCubic,
		easeInOutCubic,
		easeOutBack,
		lerp,
		roundRectPath,
		drawFittedLine: (c, text, x, y, maxWidth, weight, sizePx, fontFamily = SANS) => {
			drawFittedLine(c, text, x, y, maxWidth, weight, sizePx, fontFamily);
		},
		drawWrappedBlock,
		drawCallDirectionIcon: (c, type, cx, cy, size, color) => {
			drawCallDirectionIcon(c, type === "incoming" ? "in" : type === "outgoing" ? "out" : "missed", cx, cy, size, color);
		},
		drawTouchPointer,
		computeTouchMotion: (pVal, startX, startY, targetX, targetY, moveStart, tapAt, fadeOutEnd) => {
			const motion = computeTouchMotion(pVal, startX, startY, targetX, targetY, moveStart, tapAt, fadeOutEnd ?? Math.min(1, tapAt + .16));
			return {
				x: motion.x,
				y: motion.y,
				alpha: motion.visibleAlpha,
				press: motion.pressProgress
			};
		},
		drawPhoneAppChrome,
		drawBottomNavAndGesture,
		drawBottomSheet
	});
	if (scene.id === "hook") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Recent Calls",
			pageSub: "Today · Dual-SIM Live Call Log",
			subTabs: [
				"All (14)",
				"SIM 1",
				"SIM 2",
				"Missed"
			],
			activeSubTabFloat: 0,
			bellCount: 2
		});
		const sumH = Math.round(u * .145);
		roundRectPath(ctx, bodyX, bodyY, bodyW, sumH, Math.round(u * .036));
		ctx.fillStyle = palette.navy;
		ctx.fill();
		const kpis = [
			{
				label: "CALLS",
				val: `${Math.round(14 * easeOutCubic(clamp01(localT / .4)))}`,
				c: "#FFFFFF"
			},
			{
				label: "TALK TIME",
				val: "1h 12m",
				c: "#4FA3F7"
			},
			{
				label: "EST. SPEND",
				val: `${(24.8 * easeOutCubic(clamp01(localT / .5))).toFixed(2)} ETB`,
				c: "#FF6A00"
			}
		];
		const kw = bodyW / 3;
		kpis.forEach((k, idx) => {
			const kx = bodyX + idx * kw + kw / 2;
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = "rgba(226, 232, 240, 0.72)";
			drawFittedLine(ctx, k.label, kx, bodyY + sumH * .2, kw - 10, 700, u * .022, SANS);
			ctx.fillStyle = k.c;
			drawFittedLine(ctx, k.val, kx, bodyY + sumH * .5, kw - 10, 800, u * .034, MONO);
		});
		const listY = bodyY + sumH + Math.round(u * .03);
		const listH = bodyH - sumH - Math.round(u * .03);
		const rowGap = Math.round(u * .024);
		const rowH = Math.min(Math.round(u * .165), (listH - rowGap * 3) / 4);
		const newCallPop = easeOutBack(clamp01((localT - .32) / .26));
		const callRows = [
			{
				name: "Hanna Girma",
				sim: "SIM 1 · ETC",
				time: "Just now",
				dur: "3m 12s",
				cost: "1.60 ETB",
				kind: "out",
				isNew: true
			},
			{
				name: "Dawit Bekele",
				sim: "SIM 1 · ETC",
				time: "9:18 AM",
				dur: "8m 40s",
				cost: "4.35 ETB",
				kind: "out"
			},
			{
				name: "Selamawit Tadesse",
				sim: "SIM 2 · SFC",
				time: "8:52 AM",
				dur: "5m 05s",
				cost: "Incoming",
				kind: "in"
			},
			{
				name: "Abebe Kebede",
				sim: "SIM 1 · ETC",
				time: "8:15 AM",
				dur: "Missed",
				cost: "Callback",
				kind: "missed"
			}
		];
		ctx.save();
		ctx.beginPath();
		ctx.rect(sx, listY - 4, sw, listH + 10);
		ctx.clip();
		callRows.forEach((row, idx) => {
			const shift = idx === 0 ? 0 : (rowH + rowGap) * clamp01(newCallPop);
			const baseIdx = idx === 0 ? 0 : idx - 1;
			const ry = idx === 0 ? listY - (1 - clamp01(newCallPop)) * rowH * .7 : listY + baseIdx * (rowH + rowGap) + shift;
			const alpha = idx === 0 ? clamp01((localT - .32) / .16) : easeOutCubic(clamp01((localT - idx * .06) / .25));
			if (alpha <= .01) return;
			ctx.save();
			ctx.globalAlpha *= alpha;
			roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * .032));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = row.isNew ? palette.accent : palette.cardBorder;
			ctx.lineWidth = row.isNew ? 1.8 : 1.2;
			ctx.stroke();
			const iconS = Math.round(rowH * .56);
			const iconX = bodyX + u * .03;
			const iconY = ry + (rowH - iconS) / 2;
			const kindColor = row.kind === "in" ? palette.emerald : row.kind === "out" ? palette.accent : palette.danger;
			roundRectPath(ctx, iconX, iconY, iconS, iconS, iconS / 2);
			ctx.fillStyle = row.kind === "in" ? "rgba(16,185,129,0.14)" : row.kind === "out" ? "rgba(255,106,0,0.14)" : "rgba(239,68,68,0.14)";
			ctx.fill();
			drawCallDirectionIcon(ctx, row.kind, iconX + iconS / 2, iconY + iconS / 2, iconS * .6, kindColor);
			const tx = iconX + iconS + u * .028;
			const rightX = bodyX + bodyW - u * .03;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, row.name, tx, ry + rowH * .2, bodyW * .52, 700, u * .035, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, `${row.sim} · ${row.time}`, tx, ry + rowH * .56, bodyW * .54, 500, u * .024, MONO);
			ctx.textAlign = "right";
			ctx.fillStyle = kindColor;
			drawFittedLine(ctx, row.cost, rightX, ry + rowH * .2, bodyW * .3, 800, u * .031, MONO);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, row.dur, rightX, ry + rowH * .56, bodyW * .28, 600, u * .024, MONO);
			ctx.restore();
		});
		ctx.restore();
		drawBottomNavAndGesture("Calls");
	}
	if (scene.id === "tariffs") {
		const tabSwitchT = easeInOutCubic(clamp01((localT - .44) / .16));
		const { bodyX, bodyY, bodyW, bodyH, subTabRects } = drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Usage & Bundles",
			pageSub: "Dual-SIM ETB spend & live voice packages",
			subTabs: [
				"SIM Usage",
				"Bundles",
				"Carrier"
			],
			activeSubTabFloat: tabSwitchT
		});
		const gap = Math.round(u * .028);
		const cardH = Math.round((bodyH - gap) / 2);
		const drawUsageCard = (y, simLabel, carrier, rateLine, etbVal, bundleTitle, minsLeft, totalMins, accent) => {
			ctx.save();
			roundRectPath(ctx, bodyX, y, bodyW, cardH, Math.round(u * .038));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = tabSwitchT > .5 ? accent : palette.cardBorder;
			ctx.lineWidth = tabSwitchT > .5 ? 1.8 : 1.3;
			ctx.stroke();
			ctx.clip();
			const ip = Math.round(u * .042);
			const iw = bodyW - ip * 2;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = accent;
			drawFittedLine(ctx, `${simLabel} · ${carrier}`, bodyX + ip, y + ip, iw, 700, u * .031, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, tabSwitchT < .5 ? rateLine : bundleTitle, bodyX + ip, y + ip + u * .042, iw, 500, u * .025, SANS);
			const countAnim = easeOutCubic(clamp01((localT - .08) / .35));
			const primaryMetric = tabSwitchT < .5 ? `${(etbVal * countAnim).toFixed(2)} ETB` : `${Math.round(minsLeft * easeOutCubic(clamp01((localT - .46) / .25)))} min left`;
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, primaryMetric, bodyX + ip, y + cardH * .38, iw, 800, u * .072, MONO);
			const pbH = Math.max(8, Math.round(u * .022));
			const pbY = y + cardH - ip - pbH - u * .044;
			roundRectPath(ctx, bodyX + ip, pbY, iw, pbH, pbH / 2);
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			const targetRatio = minsLeft / totalMins;
			const barProg = targetRatio * easeOutCubic(clamp01((localT - .14) / .45));
			roundRectPath(ctx, bodyX + ip, pbY, Math.max(pbH, iw * barProg), pbH, pbH / 2);
			ctx.fillStyle = accent;
			ctx.fill();
			ctx.fillStyle = palette.textSecondary;
			const footText = tabSwitchT < .5 ? `Active Bundle: ${minsLeft} / ${totalMins} min left` : `${Math.round(targetRatio * 100)}% remaining · Renews in 12 days`;
			drawFittedLine(ctx, footText, bodyX + ip, pbY + pbH + u * .016, iw, 600, u * .025, MONO);
			ctx.restore();
		};
		drawUsageCard(bodyY, "SIM 1", "Ethio Telecom (ETC)", "0.50 ETB/min · Per-second billing", 164.5, "Monthly Voice 200m · Active", 142, 200, palette.accent);
		drawUsageCard(bodyY + cardH + gap, "SIM 2", "Safaricom (SFC)", "0.55 ETB/min · Monthly package", 84, "Safaricom Voice 150m · Active", 84, 150, palette.blue);
		drawBottomNavAndGesture("Usage");
		const targetTab = subTabRects[1] ?? {
			x: bodyX + bodyW * .34,
			y: bodyY - u * .07,
			w: bodyW * .3,
			h: u * .06
		};
		const touch = computeTouchMotion(localT, bodyX + bodyW * .72, bodyY + cardH * .6, targetTab.x + targetTab.w / 2, targetTab.y + targetTab.h / 2, .24, .42, .66);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "topCallers") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Analytics",
			pageTitle: "Top Callers",
			pageSub: "Ranked by talk time · Hidar 2019 EC",
			subTabs: [
				"Overview",
				"Trends",
				"Top Callers"
			],
			activeSubTabFloat: 2
		});
		const callers = [
			{
				initial: "D",
				name: "Dawit Bekele",
				tag: "Work · VIP",
				meta: "18 calls · SIM 1 · 21.50 ETB",
				mins: "42m 10s",
				ratio: .94,
				color: palette.accent
			},
			{
				initial: "S",
				name: "Selamawit Tadesse",
				tag: "Family",
				meta: "12 calls · SIM 2 · 15.80 ETB",
				mins: "31m 40s",
				ratio: .72,
				color: palette.blue
			},
			{
				initial: "A",
				name: "Abebe Kebede",
				tag: "Client",
				meta: "9 calls · SIM 1 · 9.60 ETB",
				mins: "19m 15s",
				ratio: .48,
				color: palette.emerald
			},
			{
				initial: "H",
				name: "Hanna Girma",
				tag: "Friend",
				meta: "7 calls · SIM 2 · 7.10 ETB",
				mins: "14m 20s",
				ratio: .36,
				color: palette.accent
			}
		];
		const rowGap = Math.round(u * .022);
		const rowH = Math.min(Math.round(u * .19), (bodyH - rowGap * 3) / 4);
		const sheetOpen = clamp01((localT - .46) / .2);
		callers.forEach((c, idx) => {
			const ry = bodyY + idx * (rowH + rowGap);
			const rev = easeOutCubic(clamp01((localT - idx * .06) / .28));
			const isPressed = idx === 0 && localT >= .4 && localT <= .5;
			ctx.save();
			ctx.globalAlpha *= rev;
			if (isPressed) {
				ctx.translate(bodyX + bodyW / 2, ry + rowH / 2);
				ctx.scale(.97, .97);
				ctx.translate(-(bodyX + bodyW / 2), -(ry + rowH / 2));
			}
			roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * .032));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = idx === 0 && localT >= .4 ? palette.accent : palette.cardBorder;
			ctx.lineWidth = idx === 0 && localT >= .4 ? 1.8 : 1.2;
			ctx.stroke();
			const rp = Math.round(u * .03);
			const avS = Math.round(rowH * .56);
			const avX = bodyX + rp;
			const avY = ry + (rowH - avS) / 2;
			roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
			ctx.fillStyle = c.color;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, c.initial, avX + avS / 2, avY + avS / 2, avS, 800, avS * .48, SANS);
			const tx = avX + avS + u * .028;
			const tw = bodyW - rp * 2 - avS - u * .028;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, c.name, tx, ry + rp * .7, tw * .68, 700, u * .035, SANS);
			ctx.textAlign = "right";
			ctx.fillStyle = c.color;
			drawFittedLine(ctx, c.mins, bodyX + bodyW - rp, ry + rp * .7, tw * .3, 800, u * .033, MONO);
			ctx.textAlign = "left";
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, `${c.tag} · ${c.meta}`, tx, ry + rp * .7 + u * .044, tw, 500, u * .024, MONO);
			const bh = Math.max(5, u * .012);
			const by = ry + rowH - rp * .75 - bh;
			roundRectPath(ctx, tx, by, tw, bh, bh / 2);
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			roundRectPath(ctx, tx, by, Math.max(bh, tw * c.ratio * rev), bh, bh / 2);
			ctx.fillStyle = c.color;
			ctx.fill();
			ctx.restore();
		});
		drawBottomNavAndGesture("Analytics");
		drawBottomSheet(sheetOpen, Math.round(sh * .47), (rect) => {
			const avS = Math.round(u * .125);
			roundRectPath(ctx, rect.x, rect.y, avS, avS, avS / 2);
			ctx.fillStyle = palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "DB", rect.x + avS / 2, rect.y + avS / 2, avS, 800, avS * .42, SANS);
			const tx = rect.x + avS + u * .032;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Dawit Bekele", tx, rect.y + u * .01, rect.w - avS - u * .04, 800, u * .044, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "+251 911 ••• 482 · Work · SIM 1 (ETC)", tx, rect.y + u * .064, rect.w - avS - u * .04, 500, u * .025, MONO);
			const statsY = rect.y + avS + u * .04;
			const statsH = Math.round(u * .135);
			const sGap = Math.round(u * .02);
			const sW = (rect.w - sGap * 2) / 3;
			[
				{
					l: "CALLS",
					v: "18",
					c: palette.textPrimary
				},
				{
					l: "TALK TIME",
					v: "42m 10s",
					c: palette.blue
				},
				{
					l: "SPEND",
					v: "21.50 ETB",
					c: palette.accent
				}
			].forEach((st, i) => {
				const bx = rect.x + i * (sW + sGap);
				roundRectPath(ctx, bx, statsY, sW, statsH, Math.round(u * .026));
				ctx.fillStyle = palette.elevatedBg;
				ctx.fill();
				ctx.textAlign = "center";
				ctx.fillStyle = palette.textSecondary;
				drawFittedLine(ctx, st.l, bx + sW / 2, statsY + statsH * .2, sW - 8, 700, u * .021, SANS);
				ctx.fillStyle = st.c;
				drawFittedLine(ctx, st.v, bx + sW / 2, statsY + statsH * .54, sW - 8, 800, u * .031, MONO);
			});
			const btnY = rect.y + rect.h - Math.round(u * .105);
			const btnH = Math.round(u * .098);
			const bW = (rect.w - sGap) / 2;
			roundRectPath(ctx, rect.x, btnY, bW, btnH, Math.round(u * .028));
			ctx.fillStyle = palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "Call Now", rect.x + bW / 2, btnY + btnH / 2, bW - 12, 700, u * .033, SANS);
			roundRectPath(ctx, rect.x + bW + sGap, btnY, bW, btnH, Math.round(u * .028));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Send Wish", rect.x + bW + sGap + bW / 2, btnY + btnH / 2, bW - 12, 700, u * .033, SANS);
		});
		const touch = computeTouchMotion(localT, bodyX + bodyW * .72, bodyY + rowH * 2.4, bodyX + bodyW * .48, bodyY + rowH * .5, .24, .42, .56);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "trends") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Analytics",
			pageTitle: "Talk-Time Trends",
			pageSub: "Last 7 Days · Peak Hours & Spend",
			subTabs: [
				"Overview",
				"Trends",
				"Top Callers"
			],
			activeSubTabFloat: 1
		});
		const gap = Math.round(u * .024);
		const kpiH = Math.round(u * .145);
		const kW = (bodyW - gap) / 2;
		const countP = easeOutCubic(clamp01(localT / .42));
		const kpis = [
			{
				label: "TOTAL CALLS",
				val: `${Math.round(64 * countP)}`,
				c: palette.textPrimary
			},
			{
				label: "TALK TIME",
				val: "3h 48m",
				c: palette.blue
			},
			{
				label: "MISSED",
				val: `${Math.round(5 * countP)}`,
				c: palette.danger
			},
			{
				label: "EST. SPEND",
				val: `${Math.round(164 * countP)} ETB`,
				c: palette.accent
			}
		];
		const kCellH = Math.round(kpiH * .74);
		kpis.forEach((k, idx) => {
			const col = idx % 2;
			const row = Math.floor(idx / 2);
			const kx = bodyX + col * (kW + gap);
			const ky = bodyY + row * (kCellH + Math.round(gap * .65));
			roundRectPath(ctx, kx, ky, kW, kCellH, Math.round(u * .028));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 1.2;
			ctx.stroke();
			const kp = Math.round(u * .026);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, k.label, kx + kp, ky + kp * .75, kW - kp * 2, 700, u * .021, SANS);
			ctx.fillStyle = k.c;
			drawFittedLine(ctx, k.val, kx + kp, ky + kCellH - kp * .7 - u * .042, kW - kp * 2, 800, u * .04, MONO);
		});
		const chartY = bodyY + kCellH * 2 + Math.round(gap * 1.45);
		const chartH = bodyH - (chartY - bodyY);
		ctx.save();
		roundRectPath(ctx, bodyX, chartY, bodyW, chartH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.3;
		ctx.stroke();
		const ip = Math.round(u * .036);
		const iw = bodyW - ip * 2;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Daily Call Minutes", bodyX + ip, chartY + ip, iw * .64, 700, u * .034, SANS);
		ctx.textAlign = "right";
		ctx.fillStyle = palette.emerald;
		drawFittedLine(ctx, "+24% wk", bodyX + ip + iw, chartY + ip + 2, iw * .34, 700, u * .028, MONO);
		const trendDays = [
			{
				day: "M",
				inVal: .42,
				outVal: .56
			},
			{
				day: "T",
				inVal: .62,
				outVal: .46
			},
			{
				day: "W",
				inVal: .5,
				outVal: .74
			},
			{
				day: "T",
				inVal: .78,
				outVal: .6
			},
			{
				day: "F",
				inVal: .74,
				outVal: .94
			},
			{
				day: "S",
				inVal: .46,
				outVal: .52
			},
			{
				day: "S",
				inVal: .58,
				outVal: .68
			}
		];
		const cTop = chartY + ip + u * .14;
		const cBot = chartY + chartH - ip - u * .095;
		const cH = Math.max(48, cBot - cTop);
		const colW = iw / trendDays.length;
		const bW = Math.max(6, Math.round(colW * .28));
		const friSelected = easeOutCubic(clamp01((localT - .5) / .16));
		let friCenterX = bodyX + ip + 4 * colW + colW / 2;
		let friBarTopY = cBot - cH * .94;
		trendDays.forEach((d, idx) => {
			const anim = easeOutCubic(clamp01((localT - idx * .045) / .36));
			const cx = bodyX + ip + idx * colW + colW / 2;
			const isPeak = idx === 4;
			const dimOthers = friSelected > .1 && !isPeak ? 1 - friSelected * .42 : 1;
			ctx.save();
			ctx.globalAlpha *= dimOthers;
			const hIn = Math.max(6, cH * d.inVal * anim);
			roundRectPath(ctx, cx - bW - 1.5, cBot - hIn, bW, hIn, 4);
			ctx.fillStyle = palette.blue;
			ctx.fill();
			const hOut = Math.max(6, cH * d.outVal * anim);
			roundRectPath(ctx, cx + 1.5, cBot - hOut, bW, hOut, 4);
			ctx.fillStyle = palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = isPeak && friSelected > .3 ? palette.accent : palette.textSecondary;
			drawFittedLine(ctx, d.day, cx, cBot + u * .016, colW, isPeak ? 800 : 600, u * .026, MONO);
			ctx.restore();
		});
		if (friSelected > .02) {
			const tipW = iw * .72;
			const tipH = u * .095;
			const tipX = Math.min(bodyX + ip + iw - tipW, Math.max(bodyX + ip, friCenterX - tipW * .65));
			const tipY = chartY + ip + u * .056 - (1 - friSelected) * u * .02;
			ctx.save();
			ctx.globalAlpha *= friSelected;
			roundRectPath(ctx, tipX, tipY, tipW, tipH, Math.round(u * .024));
			ctx.fillStyle = palette.navy;
			ctx.fill();
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = 1.5;
			ctx.stroke();
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "FRIDAY PEAK · 5–7 PM", tipX + u * .026, tipY + u * .016, tipW - u * .05, 700, u * .022, SANS);
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "54 min · 24.80 ETB", tipX + u * .026, tipY + u * .048, tipW - u * .05, 800, u * .03, MONO);
			ctx.restore();
		}
		ctx.textAlign = "left";
		ctx.textBaseline = "bottom";
		ctx.font = `600 ${Math.round(u * .025)}px ${SANS}`;
		ctx.fillStyle = palette.blue;
		ctx.fillText("● Incoming", bodyX + ip, chartY + chartH - ip * .4);
		ctx.fillStyle = palette.accent;
		ctx.fillText("● Outgoing", bodyX + ip + iw * .42, chartY + chartH - ip * .4);
		ctx.restore();
		drawBottomNavAndGesture("Analytics");
		const touch = computeTouchMotion(localT, bodyX + ip + colW * 1.5, cBot - cH * .35, friCenterX, friBarTopY + cH * .25, .28, .48, .72);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "ussd") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Carrier USSD",
			pageSub: "One-tap Ethio Telecom & Safaricom codes",
			subTabs: ["Ethio Telecom", "Safaricom"],
			activeSubTabFloat: 0
		});
		const codes = ETHIOPIAN_USSD_CODES.slice(0, 6);
		const gap = Math.round(u * .022);
		const cellW = (bodyW - gap) / 2;
		const cellH = (bodyH - gap * 2) / 3;
		const dialOpen = clamp01((localT - .42) / .16);
		const resolvedBalance = clamp01((localT - .62) / .14);
		codes.forEach((code, idx) => {
			const col = idx % 2;
			const row = Math.floor(idx / 2);
			const cx = bodyX + col * (cellW + gap);
			const cy = bodyY + row * (cellH + gap);
			const rev = easeOutCubic(clamp01((localT - idx * .05) / .26));
			const cColor = code.carrier === "ETC" ? palette.accent : palette.blue;
			const isTapped = idx === 0 && localT >= .36 && localT <= .46;
			ctx.save();
			ctx.globalAlpha *= rev;
			if (isTapped) {
				ctx.translate(cx + cellW / 2, cy + cellH / 2);
				ctx.scale(.95, .95);
				ctx.translate(-(cx + cellW / 2), -(cy + cellH / 2));
			}
			roundRectPath(ctx, cx, cy, cellW, cellH, Math.round(u * .032));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = idx === 0 && localT >= .36 ? palette.accent : palette.cardBorder;
			ctx.lineWidth = idx === 0 && localT >= .36 ? 2 : 1.2;
			ctx.stroke();
			const cp = Math.round(u * .026);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = cColor;
			drawFittedLine(ctx, code.carrier === "ETC" ? "ETC · SIM 1" : "SFC · SIM 2", cx + cp, cy + cp, cellW - cp * 2, 700, u * .021, SANS);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, code.code, cx + cp, cy + cp + u * .032, cellW - cp * 2, 800, u * .04, MONO);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, code.label, cx + cp, cy + cellH - cp - u * .034, cellW - cp * 2, 600, u * .025, SANS);
			ctx.restore();
		});
		drawBottomNavAndGesture("Usage");
		if (dialOpen > .01) {
			const p = easeOutCubic(dialOpen);
			ctx.fillStyle = `rgba(6, 12, 26, ${.52 * p})`;
			ctx.fillRect(sx, sy + statusH, sw, sh - statusH);
			const dW = sw * .84;
			const dH = u * .48;
			const dX = sx + (sw - dW) / 2;
			const dY = sy + (sh - dH) / 2 + (1 - p) * u * .06;
			ctx.save();
			ctx.globalAlpha *= p;
			roundRectPath(ctx, dX, dY, dW, dH, Math.round(u * .048));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = 2;
			ctx.stroke();
			const dp = Math.round(u * .048);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "SIM 1 · ETHIO TELECOM USSD", dX + dp, dY + dp, dW - dp * 2, 700, u * .024, SANS);
			if (resolvedBalance < .35) {
				ctx.fillStyle = palette.textPrimary;
				drawFittedLine(ctx, "Running USSD code *804#…", dX + dp, dY + dp + u * .065, dW - dp * 2, 700, u * .038, MONO);
				const spinX = dX + dW / 2;
				const spinY = dY + dH * .66;
				const ang = tSec * 7;
				ctx.beginPath();
				ctx.arc(spinX, spinY, u * .045, ang, ang + Math.PI * 1.4);
				ctx.strokeStyle = palette.accent;
				ctx.lineWidth = 3.5;
				ctx.stroke();
			} else {
				ctx.fillStyle = palette.emerald;
				drawFittedLine(ctx, "Balance: 142.50 ETB", dX + dp, dY + dp + u * .058, dW - dp * 2, 800, u * .048, MONO);
				ctx.fillStyle = palette.textPrimary;
				ctx.font = `500 ${Math.round(u * .03)}px ${SANS}`;
				drawWrappedBlock(ctx, "Voice Bundle: 142 min remaining.\nValid for 12 more days on SIM 1.", dX + dp, dY + dp + u * .135, dW - dp * 2, Math.round(u * .044), 3);
				const okW = dW * .34;
				const okH = u * .076;
				roundRectPath(ctx, dX + dW - dp - okW, dY + dH - dp - okH, okW, okH, Math.round(u * .022));
				ctx.fillStyle = palette.accent;
				ctx.fill();
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillStyle = "#FFFFFF";
				drawFittedLine(ctx, "OK", dX + dW - dp - okW / 2, dY + dH - dp - okH / 2, okW, 800, u * .032, SANS);
			}
			ctx.restore();
		}
		const touch = computeTouchMotion(localT, bodyX + bodyW * .68, bodyY + cellH * 1.8, bodyX + cellW * .5, bodyY + cellH * .5, .2, .38, .52);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "hotlines") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Emergency Hotlines",
			pageSub: "24/7 Police, Ambulance, Fire & Utilities",
			subTabs: ["USSD", "Emergency"],
			activeSubTabFloat: 1
		});
		const hotlines = ETHIOPIAN_EMERGENCY_HOTLINES.slice(0, 6);
		const gap = Math.round(u * .022);
		const cellW = (bodyW - gap) / 2;
		const cellH = (bodyH - gap * 2) / 3;
		const callSheetOpen = clamp01((localT - .44) / .18);
		hotlines.forEach((h, idx) => {
			const col = idx % 2;
			const row = Math.floor(idx / 2);
			const cx = bodyX + col * (cellW + gap);
			const cy = bodyY + row * (cellH + gap);
			const rev = easeOutCubic(clamp01((localT - idx * .05) / .25));
			const badgeColor = h.category === "medical" ? palette.emerald : h.category === "utility" ? palette.blue : palette.danger;
			ctx.save();
			ctx.globalAlpha *= rev;
			roundRectPath(ctx, cx, cy, cellW, cellH, Math.round(u * .032));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = badgeColor;
			ctx.lineWidth = idx === 1 && localT >= .38 ? 2.2 : 1.3;
			ctx.stroke();
			const cp = Math.round(u * .026);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = badgeColor;
			drawFittedLine(ctx, h.number, cx + cp, cy + cp, cellW * .55, 800, u * .048, MONO);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, h.label, cx + cp, cy + cp + u * .064, cellW - cp * 2, 700, u * .028, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, h.amharicLabel, cx + cp, cy + cellH - cp - u * .032, cellW - cp * 2, 600, u * .025, SANS);
			ctx.restore();
		});
		drawBottomNavAndGesture("Calls");
		drawBottomSheet(callSheetOpen, Math.round(sh * .45), (rect) => {
			const cx = rect.x + rect.w / 2;
			const ringY = rect.y + u * .11;
			for (let r = 0; r < 2; r += 1) {
				const phase = (localT * 2.8 + r * .5) % 1;
				ctx.beginPath();
				ctx.arc(cx, ringY, u * (.065 + phase * .08), 0, Math.PI * 2);
				ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - phase) * .55})`;
				ctx.lineWidth = 2.5;
				ctx.stroke();
			}
			ctx.beginPath();
			ctx.arc(cx, ringY, u * .072, 0, Math.PI * 2);
			ctx.fillStyle = palette.emerald;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "907", cx, ringY, u * .12, 800, u * .042, MONO);
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Calling Ambulance · አምቡላንስ", cx, ringY + u * .095, rect.w, 800, u * .038, SANS);
			ctx.fillStyle = palette.emerald;
			drawFittedLine(ctx, "24/7 Toll-Free Ethiopian Emergency Line", cx, ringY + u * .148, rect.w, 600, u * .026, SANS);
			const endW = rect.w * .54;
			const endH = u * .092;
			roundRectPath(ctx, cx - endW / 2, rect.y + rect.h - endH, endW, endH, endH / 2);
			ctx.fillStyle = palette.danger;
			ctx.fill();
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "End Call", cx, rect.y + rect.h - endH / 2, endW, 700, u * .032, SANS);
		});
		const touch = computeTouchMotion(localT, bodyX + bodyW * .3, bodyY + cellH * 1.8, bodyX + cellW + gap + cellW * .5, bodyY + cellH * .5, .22, .4, .54);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.emerald
		});
	}
	if (scene.id === "streaks") {
		const { bodyX, bodyY, bodyW, bodyH, headerBottomY } = drawPhoneAppChrome({
			activeTab: "Settings",
			pageTitle: "Score & Streaks",
			pageSub: "EAT Timezone · Weekly Goal 3/3",
			subTabs: ["Streaks", "Badges (6)"],
			activeSubTabFloat: 0
		});
		const gap = Math.round(u * .026);
		const streakH = Math.round(bodyH * .44);
		const badgeY = bodyY + streakH + gap;
		const badgeH = bodyH - streakH - gap;
		roundRectPath(ctx, bodyX, bodyY, bodyW, streakH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.3;
		ctx.stroke();
		const ip = Math.round(u * .038);
		const iw = bodyW - ip * 2;
		const SundayLocked = localT >= .48;
		const streakNum = SundayLocked ? 14 : 13;
		const ptsNum = Math.round(lerp(1130, 1280, easeOutCubic(clamp01((localT - .35) / .25))));
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.emerald;
		drawFittedLine(ctx, "ACTIVE CALLING STREAK", bodyX + ip, bodyY + ip, iw, 700, u * .024, SANS);
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, `${streakNum} Days · ${ptsNum.toLocaleString()} pts`, bodyX + ip, bodyY + ip + u * .038, iw, 800, u * .052, SANS);
		const days = [
			"M",
			"T",
			"W",
			"T",
			"F",
			"S",
			"S"
		];
		const pGap = Math.round(u * .016);
		const pW = (iw - pGap * 6) / 7;
		const pH = Math.min(Math.round(u * .095), streakH * .34);
		const pY = bodyY + streakH - ip - pH;
		days.forEach((d, idx) => {
			const px = bodyX + ip + idx * (pW + pGap);
			const litAt = idx * .068 + .08;
			const isLit = localT >= litAt;
			const pop = isLit ? easeOutBack(clamp01((localT - litAt) / .14)) : 1;
			ctx.save();
			ctx.translate(px + pW / 2, pY + pH / 2);
			ctx.scale(.85 + .15 * pop, .85 + .15 * pop);
			ctx.translate(-(px + pW / 2), -(pY + pH / 2));
			roundRectPath(ctx, px, pY, pW, pH, Math.round(u * .02));
			ctx.fillStyle = isLit ? palette.emerald : palette.elevatedBg;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = isLit ? "#FFFFFF" : palette.textSecondary;
			drawFittedLine(ctx, d, px + pW / 2, pY + pH / 2, pW - 4, 800, u * .028, MONO);
			ctx.restore();
		});
		const badges = [
			{
				title: "Inner Circle Tier",
				sub: "100+ min with Dawit Bekele",
				color: palette.accent
			},
			{
				title: "Zero Missed Callbacks",
				sub: "Returned 10/10 missed calls",
				color: palette.emerald
			},
			{
				title: "Holiday Greeter",
				sub: "Sent Enkutatash wishes",
				color: palette.blue
			}
		];
		const bGap = Math.round(u * .02);
		const bRowH = (badgeH - bGap * 2) / 3;
		badges.forEach((b, idx) => {
			const by = badgeY + idx * (bRowH + bGap);
			const rev = easeOutCubic(clamp01((localT - idx * .09) / .28));
			ctx.save();
			ctx.globalAlpha *= rev;
			roundRectPath(ctx, bodyX, by, bodyW, bRowH, Math.round(u * .03));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = idx === 0 && SundayLocked ? palette.accent : palette.cardBorder;
			ctx.lineWidth = idx === 0 && SundayLocked ? 1.8 : 1.2;
			ctx.stroke();
			const bp = Math.round(u * .03);
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = b.color;
			drawFittedLine(ctx, b.title, bodyX + bp, by + bRowH * .2, bodyW - bp * 2, 700, u * .033, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, b.sub, bodyX + bp, by + bRowH * .58, bodyW - bp * 2, 500, u * .024, SANS);
			ctx.restore();
		});
		drawBottomNavAndGesture("Settings");
		const toastP = easeOutBack(clamp01((localT - .5) / .18));
		if (localT >= .5) {
			const tW = bodyW;
			const tH = u * .125;
			const tY = lerp(headerBottomY - tH - 12, headerBottomY + u * .02, clamp01(toastP));
			ctx.save();
			ctx.shadowColor = "rgba(0,0,0,0.28)";
			ctx.shadowBlur = u * .04;
			roundRectPath(ctx, bodyX, tY, tW, tH, Math.round(u * .032));
			ctx.fillStyle = palette.navy;
			ctx.fill();
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = 1.8;
			ctx.stroke();
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "BADGE UNLOCKED · +150 PTS", bodyX + u * .038, tY + tH * .18, tW - u * .07, 800, u * .023, SANS);
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "14-Day Streak · Inner Circle Tier", bodyX + u * .038, tY + tH * .52, tW - u * .07, 700, u * .032, SANS);
			ctx.restore();
		}
	}
	if (scene.id === "calendar") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Ethiopian Calendar",
			pageSub: "Hidar (ኅዳር) 2019 EC · Nov – Dec 2026",
			subTabs: [
				"Month",
				"Holidays (6)",
				"Events"
			],
			activeSubTabFloat: 0
		});
		roundRectPath(ctx, bodyX, bodyY, bodyW, bodyH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.3;
		ctx.stroke();
		const ip = Math.round(u * .032);
		const iw = bodyW - ip * 2;
		const weekDays = [
			"M",
			"T",
			"W",
			"T",
			"F",
			"S",
			"S"
		];
		const cGap = Math.round(u * .012);
		const colW = (iw - cGap * 6) / 7;
		const hdH = Math.round(u * .044);
		const cellH = (bodyH - ip * 2 - hdH - u * .07 - cGap * 3) / 4;
		weekDays.forEach((wd, col) => {
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, wd, bodyX + ip + col * (colW + cGap) + colW / 2, bodyY + ip, colW, 700, u * .024, SANS);
		});
		const selectedDay = localT >= .42 ? 21 : 15;
		let day21X = bodyX + ip;
		let day21Y = bodyY + ip;
		for (let r = 0; r < 4; r += 1) for (let c = 0; c < 7; c += 1) {
			const ecDay = r * 7 + c + 1;
			const gcDay = (ecDay + 9 - 1) % 30 + 1;
			const cx = bodyX + ip + c * (colW + cGap);
			const cy = bodyY + ip + hdH + r * (cellH + cGap);
			if (ecDay === 21) {
				day21X = cx + colW / 2;
				day21Y = cy + cellH / 2;
			}
			const isSel = ecDay === selectedDay;
			const isHoliday = ecDay === 21 || ecDay === 29;
			const hasCall = ecDay === 15 || ecDay === 21;
			roundRectPath(ctx, cx, cy, colW, cellH, Math.round(u * .018));
			ctx.fillStyle = isSel ? palette.isLightShell ? "#FFF0E6" : "rgba(255,106,0,0.22)" : "transparent";
			ctx.fill();
			ctx.strokeStyle = isSel ? palette.accent : palette.cardBorder;
			ctx.lineWidth = isSel ? 1.8 : .9;
			ctx.stroke();
			const cp = Math.max(3, Math.round(colW * .1));
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = isSel ? palette.accent : palette.textPrimary;
			drawFittedLine(ctx, String(ecDay), cx + cp, cy + cp, colW * .65, 800, u * .03, MONO);
			ctx.textAlign = "right";
			ctx.fillStyle = palette.textMuted;
			drawFittedLine(ctx, String(gcDay), cx + colW - cp, cy + cp + 1, colW * .45, 500, u * .019, MONO);
			let dx = cx + cp + 3;
			const dy = cy + cellH - cp - 3;
			const dr = Math.max(2.2, u * .0065);
			if (isHoliday) {
				ctx.beginPath();
				ctx.arc(dx, dy, dr, 0, Math.PI * 2);
				ctx.fillStyle = palette.accent;
				ctx.fill();
				dx += dr * 2.8;
			}
			if (hasCall) {
				ctx.beginPath();
				ctx.arc(dx, dy, dr, 0, Math.PI * 2);
				ctx.fillStyle = palette.emerald;
				ctx.fill();
			}
		}
		const legY = bodyY + bodyH - ip - u * .016;
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.font = `600 ${Math.round(u * .023)}px ${SANS}`;
		ctx.fillStyle = palette.accent;
		ctx.fillText("● Holiday", bodyX + ip, legY);
		ctx.fillStyle = palette.emerald;
		ctx.fillText("● Scheduled Call", bodyX + ip + iw * .42, legY);
		drawBottomNavAndGesture("Calendar");
		drawBottomSheet(clamp01((localT - .46) / .18), Math.round(sh * .36), (rect) => {
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "HIDAR 21, 2019 EC · NOV 30, 2026", rect.x, rect.y, rect.w, 700, u * .025, MONO);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Hidar Tsion (ኅዳር ጽዮን)", rect.x, rect.y + u * .038, rect.w, 800, u * .044, SANS);
			const evY = rect.y + u * .11;
			const evH = u * .115;
			roundRectPath(ctx, rect.x, evY, rect.w, evH, Math.round(u * .028));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			ctx.fillStyle = palette.emerald;
			drawFittedLine(ctx, "SCHEDULED CALLBACK · 6:00 PM", rect.x + u * .032, evY + evH * .18, rect.w - u * .06, 700, u * .022, SANS);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "Call Mom · Send Hidar Tsion Greeting", rect.x + u * .032, evY + evH * .54, rect.w - u * .06, 700, u * .03, SANS);
		});
		const touch = computeTouchMotion(localT, bodyX + bodyW * .25, bodyY + bodyH * .55, day21X, day21Y, .22, .4, .54);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "birthdayWish") {
		const { bodyX, bodyY, bodyW, bodyH, headerBottomY } = drawPhoneAppChrome({
			activeTab: "Calendar",
			pageTitle: "Wish Composer",
			pageSub: "Birthday alerts & 1-tap Amharic wishes",
			subTabs: ["Amharic", "English"],
			activeSubTabFloat: 0
		});
		const sentState = localT >= .72;
		roundRectPath(ctx, bodyX, bodyY, bodyW, bodyH, Math.round(u * .036));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.3;
		ctx.stroke();
		const ip = Math.round(u * .038);
		const iw = bodyW - ip * 2;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, "TO: HANNA GIRMA · HIDAR 15 EC", bodyX + ip, bodyY + ip, iw, 700, u * .024, SANS);
		const msgY = bodyY + ip + u * .05;
		const btnH = Math.round(u * .1);
		const msgH = Math.max(80, bodyH - ip * 2 - u * .05 - btnH * 2 - u * .05);
		roundRectPath(ctx, bodyX + ip, msgY, iw, msgH, Math.round(u * .028));
		ctx.fillStyle = palette.elevatedBg;
		ctx.fill();
		const fullWish = "መልካም ልደት ሃና! ጤና፣ ደስታ እና ስኬት የሞላበት አዲስ ዓመት ይሁንልሽ። — Melkam Lidet!";
		const charsVis = Math.max(8, Math.floor(64 * easeOutCubic(clamp01((localT - .14) / .44))));
		ctx.fillStyle = palette.textPrimary;
		ctx.font = `600 ${Math.round(u * .034)}px ${SANS}`;
		drawWrappedBlock(ctx, fullWish.slice(0, charsVis), bodyX + ip * 1.4, msgY + ip * .8, iw - ip * .8, Math.round(u * .05), 4);
		const channels = [
			"Telegram",
			"WhatsApp",
			"SMS",
			"Copy"
		];
		const bGap = Math.round(u * .02);
		const bW = (iw - bGap) / 2;
		const gridY = bodyY + bodyH - ip - btnH * 2 - bGap;
		let tgBtnCenterX = bodyX + ip + bW / 2;
		let tgBtnCenterY = gridY + btnH / 2;
		channels.forEach((ch, idx) => {
			const col = idx % 2;
			const row = Math.floor(idx / 2);
			const bx = bodyX + ip + col * (bW + bGap);
			const by = gridY + row * (btnH + bGap);
			const isTg = idx === 0;
			const bg = isTg ? sentState ? palette.emerald : palette.accent : palette.elevatedBg;
			const fg = isTg ? "#FFFFFF" : palette.textPrimary;
			roundRectPath(ctx, bx, by, bW, btnH, Math.round(u * .026));
			ctx.fillStyle = bg;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = fg;
			drawFittedLine(ctx, isTg && sentState ? "Sent ✓" : ch, bx + bW / 2, by + btnH / 2, bW - 10, 700, u * .031, SANS);
		});
		drawBottomNavAndGesture("Calendar");
		const notifIn = easeOutBack(clamp01(localT / .16));
		const notifOut = 1 - easeOutCubic(clamp01((localT - .34) / .12));
		if (notifOut > .01) {
			const nH = u * .125;
			const nY = lerp(headerBottomY - nH - 12, headerBottomY + u * .015, clamp01(notifIn));
			ctx.save();
			ctx.globalAlpha *= notifOut;
			ctx.shadowColor = "rgba(0,0,0,0.28)";
			ctx.shadowBlur = u * .04;
			roundRectPath(ctx, bodyX, nY, bodyW, nH, Math.round(u * .032));
			ctx.fillStyle = palette.navy;
			ctx.fill();
			ctx.strokeStyle = palette.accent;
			ctx.lineWidth = 1.6;
			ctx.stroke();
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.accent;
			drawFittedLine(ctx, "8:00 AM BIRTHDAY ALERT", bodyX + u * .036, nY + nH * .18, bodyW - u * .07, 800, u * .022, SANS);
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "Hanna Girma's Birthday Today!", bodyX + u * .036, nY + nH * .52, bodyW - u * .07, 700, u * .032, SANS);
			ctx.restore();
		}
		const touch = computeTouchMotion(localT, bodyX + bodyW * .72, msgY + msgH * .5, tgBtnCenterX, tgBtnCenterY, .52, .7, .88);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.emerald
		});
	}
	if (scene.id === "missedReminders") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Calls",
			pageTitle: "Alerts & Reminders",
			pageSub: "Missed-call nudges & quiet reconnects",
			subTabs: [
				"Action (2)",
				"Quiet",
				"Done"
			],
			activeSubTabFloat: 0
		});
		const calledBack = localT >= .5;
		const gap = Math.round(u * .028);
		const cardH = Math.round((bodyH - gap) / 2);
		let callBtnX = bodyX;
		let callBtnY = bodyY;
		[{
			kicker: calledBack ? "CALLING BACK · SIM 1 (ETC)" : "MISSED 7 MIN AGO · SAVED CONTACT",
			color: calledBack ? palette.emerald : palette.accent,
			title: "Dawit Bekele",
			sub: calledBack ? "Connected · 00:04 · Reminder cleared ✓" : "Ethio Telecom · Quiet hours respected",
			cta: calledBack ? "Calling… 00:04" : "Call Back"
		}, {
			kicker: calledBack ? "WEEKLY RECONNECT GOAL · 3 / 3 ✓" : "QUIET CONTACT · WEEKLY GOAL 2 / 3",
			color: palette.blue,
			title: "Mom · Last talked 18d ago",
			sub: "Reconnect before ties fade · Respects 10 PM – 7 AM",
			cta: "Call Now"
		}].forEach((c, idx) => {
			const cy = bodyY + idx * (cardH + gap);
			const rev = easeOutCubic(clamp01((localT - idx * .1) / .28));
			ctx.save();
			ctx.globalAlpha *= rev;
			roundRectPath(ctx, bodyX, cy, bodyW, cardH, Math.round(u * .036));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = c.color;
			ctx.lineWidth = idx === 0 && calledBack ? 2.2 : 1.4;
			ctx.stroke();
			const ip = Math.round(u * .038);
			const iw = bodyW - ip * 2;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = c.color;
			drawFittedLine(ctx, c.kicker, bodyX + ip, cy + ip, iw, 700, u * .023, SANS);
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, c.title, bodyX + ip, cy + ip + u * .04, iw, 800, u * .042, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, c.sub, bodyX + ip, cy + ip + u * .098, iw, 500, u * .025, SANS);
			const btnH = Math.round(u * .092);
			const btnY = cy + cardH - ip - btnH;
			const bW = iw * .56;
			if (idx === 0) {
				callBtnX = bodyX + ip + bW / 2;
				callBtnY = btnY + btnH / 2;
			}
			roundRectPath(ctx, bodyX + ip, btnY, bW, btnH, Math.round(u * .024));
			ctx.fillStyle = c.color;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, c.cta, bodyX + ip + bW / 2, btnY + btnH / 2, bW - 10, 700, u * .03, SANS);
			const sX = bodyX + ip + bW + u * .02;
			const sW = iw - bW - u * .02;
			roundRectPath(ctx, sX, btnY, sW, btnH, Math.round(u * .024));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, idx === 0 ? "Schedule" : "Snooze", sX + sW / 2, btnY + btnH / 2, sW - 8, 600, u * .028, SANS);
			ctx.restore();
		});
		drawBottomNavAndGesture("Calls");
		const touch = computeTouchMotion(localT, bodyX + bodyW * .72, bodyY + cardH * 1.4, callBtnX, callBtnY, .26, .46, .66);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.emerald
		});
	}
	if (scene.id === "reports") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Settings",
			pageTitle: "Export & Backup",
			pageSub: "PDF charts, CSV statements & JSON restore",
			subTabs: [
				"PDF Report",
				"CSV",
				"Backup"
			],
			activeSubTabFloat: 0
		});
		const gap = Math.round(u * .024);
		const rowH = Math.round((bodyH - gap * 2) / 3);
		[
			{
				tag: "PDF",
				title: "PDF Report (with charts)",
				sub: "Dual-SIM spend, Top Callers & trends",
				color: palette.accent
			},
			{
				tag: "CSV",
				title: "CSV & HTML Statement",
				sub: "Filter by date range, SIM & tag",
				color: palette.blue
			},
			{
				tag: "JSON",
				title: "Full JSON Backup",
				sub: "Contacts, birthdays, milestones & events",
				color: palette.emerald
			}
		].forEach((it, idx) => {
			const iy = bodyY + idx * (rowH + gap);
			const rev = easeOutCubic(clamp01((localT - idx * .08) / .25));
			ctx.save();
			ctx.globalAlpha *= rev;
			roundRectPath(ctx, bodyX, iy, bodyW, rowH, Math.round(u * .034));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = idx === 0 && localT >= .36 ? palette.accent : palette.cardBorder;
			ctx.lineWidth = idx === 0 && localT >= .36 ? 2 : 1.2;
			ctx.stroke();
			const ip = Math.round(u * .036);
			const tagW = Math.round(u * .14);
			const tagH = Math.round(rowH * .56);
			roundRectPath(ctx, bodyX + ip, iy + (rowH - tagH) / 2, tagW, tagH, Math.round(u * .024));
			ctx.fillStyle = it.color;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, it.tag, bodyX + ip + tagW / 2, iy + rowH / 2, tagW - 8, 800, u * .03, MONO);
			const tx = bodyX + ip + tagW + u * .03;
			const tw = bodyW - ip * 2 - tagW - u * .03;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, it.title, tx, iy + rowH * .22, tw, 700, u * .034, SANS);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, it.sub, tx, iy + rowH * .58, tw, 500, u * .024, SANS);
			ctx.restore();
		});
		drawBottomNavAndGesture("Settings");
		const sheetP = clamp01((localT - .42) / .16);
		const exportPct = easeOutCubic(clamp01((localT - .48) / .32));
		drawBottomSheet(sheetP, Math.round(sh * .44), (rect) => {
			const done = exportPct >= .99;
			ctx.textAlign = "left";
			ctx.textBaseline = "top";
			ctx.fillStyle = done ? palette.emerald : palette.accent;
			drawFittedLine(ctx, done ? "PDF EXPORT READY ✓" : `GENERATING PDF REPORT · ${Math.round(exportPct * 100)}%`, rect.x, rect.y, rect.w, 800, u * .026, MONO);
			const docY = rect.y + u * .052;
			const docH = u * .2;
			roundRectPath(ctx, rect.x, docY, rect.w, docH, Math.round(u * .028));
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			const dp = u * .03;
			ctx.fillStyle = palette.textPrimary;
			drawFittedLine(ctx, "call-report-hidar-2019.pdf", rect.x + dp, docY + dp, rect.w - dp * 2, 700, u * .031, MONO);
			ctx.fillStyle = palette.textSecondary;
			drawFittedLine(ctx, "64 Calls · 3h 48m · 248.50 ETB · Dual-SIM", rect.x + dp, docY + dp + u * .044, rect.w - dp * 2, 500, u * .023, SANS);
			const mbY = docY + docH - dp;
			[
				.45,
				.72,
				.58,
				.92,
				.68,
				.84
			].forEach((v, bIdx) => {
				const mbW = u * .034;
				const mbX = rect.x + dp + bIdx * (mbW + u * .016);
				const h = u * .065 * v * Math.max(.2, exportPct);
				roundRectPath(ctx, mbX, mbY - h, mbW, h, 3);
				ctx.fillStyle = bIdx % 2 === 0 ? palette.accent : palette.blue;
				ctx.fill();
			});
			const pbY = docY + docH + u * .032;
			const pbH = Math.max(7, u * .018);
			roundRectPath(ctx, rect.x, pbY, rect.w, pbH, pbH / 2);
			ctx.fillStyle = palette.elevatedBg;
			ctx.fill();
			roundRectPath(ctx, rect.x, pbY, Math.max(pbH, rect.w * exportPct), pbH, pbH / 2);
			ctx.fillStyle = done ? palette.emerald : palette.accent;
			ctx.fill();
		});
		const touch = computeTouchMotion(localT, bodyX + bodyW * .7, bodyY + rowH * 2.1, bodyX + bodyW * .45, bodyY + rowH * .5, .2, .38, .52);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "profileSetup") {
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Settings",
			pageTitle: "Profile & Security",
			pageSub: `New in v${APP_VERSION} · Instant Save & Auto Lock`,
			subTabs: [
				"Profile",
				"Security",
				"Appearance"
			],
			activeSubTabFloat: localT > .62 ? easeInOutCubic(clamp01((localT - .62) / .16)) : 0
		});
		const cardR = Math.round(u * .036);
		const profCardH = Math.round(bodyH * .56);
		const profRev = easeOutCubic(clamp01(localT / .22));
		ctx.save();
		ctx.globalAlpha *= profRev;
		roundRectPath(ctx, bodyX, bodyY, bodyW, profCardH, cardR);
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = localT >= .42 && localT < .68 ? palette.accent : palette.cardBorder;
		ctx.lineWidth = localT >= .42 && localT < .68 ? 2 : 1.2;
		ctx.stroke();
		const pad = Math.round(u * .036);
		const avS = Math.round(u * .135);
		const avX = bodyX + pad;
		const avY = bodyY + pad;
		roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
		ctx.fillStyle = "#FF6A00";
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "TS", avX + avS / 2, avY + avS / 2, avS * .72, 800, avS * .42, SANS);
		const tx = avX + avS + u * .032;
		const tw = bodyW - pad * 2 - avS - u * .032;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Tesfish · +251 911 234 567", tx, avY + u * .01, tw, 800, u * .034, SANS);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "Digital Creator · Addis Ababa", tx, avY + u * .06, tw, 500, u * .026, SANS);
		ctx.fillStyle = palette.accent;
		drawFittedLine(ctx, "Outfit · Large · Smooth 1-Tap Dial", tx, avY + u * .102, tw, 700, u * .022, MONO);
		const divY = avY + avS + u * .034;
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(bodyX + pad, divY);
		ctx.lineTo(bodyX + bodyW - pad, divY);
		ctx.stroke();
		const actions = [
			"Edit profile",
			"Share contact",
			"Sync now",
			"Sign out"
		];
		const btnGap = Math.round(u * .02);
		const btnW = Math.round((bodyW - pad * 2 - btnGap) / 2);
		const btnH = Math.round((bodyY + profCardH - pad - (divY + u * .024) - btnGap) / 2);
		actions.forEach((label, idx) => {
			const col = idx % 2;
			const row = Math.floor(idx / 2);
			const bx = bodyX + pad + col * (btnW + btnGap);
			const by = divY + u * .024 + row * (btnH + btnGap);
			const isActive = idx === 0 && localT >= .34 && localT < .62;
			roundRectPath(ctx, bx, by, btnW, btnH, Math.round(u * .022));
			ctx.fillStyle = isActive ? palette.accent : palette.elevatedBg;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = isActive ? "#FFFFFF" : palette.textPrimary;
			drawFittedLine(ctx, label, bx + btnW / 2, by + btnH / 2, btnW - 12, 700, u * .026, SANS);
		});
		ctx.restore();
		const lockY = bodyY + profCardH + u * .028;
		const lockH = Math.max(u * .22, bodyH - profCardH - u * .028);
		const lockRev = easeOutCubic(clamp01((localT - .16) / .24));
		ctx.save();
		ctx.globalAlpha *= lockRev;
		roundRectPath(ctx, bodyX, lockY, bodyW, lockH, cardR);
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = localT >= .62 ? palette.emerald : palette.cardBorder;
		ctx.lineWidth = localT >= .62 ? 2 : 1.2;
		ctx.stroke();
		const badgeS = Math.round(Math.min(lockH * .56, u * .11));
		const bx = bodyX + pad;
		const by = lockY + (lockH - badgeS) / 2;
		roundRectPath(ctx, bx, by, badgeS, badgeS, Math.round(badgeS * .3));
		ctx.fillStyle = palette.emerald;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, "5m", bx + badgeS / 2, by + badgeS / 2, badgeS * .8, 800, badgeS * .42, MONO);
		const ltx = bx + badgeS + u * .03;
		const ltw = bodyW - pad * 2 - badgeS - u * .03;
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = palette.textPrimary;
		drawFittedLine(ctx, "Auto App Lock · ON (5 Min)", ltx, lockY + lockH * .22, ltw, 800, u * .033, SANS);
		ctx.fillStyle = palette.textSecondary;
		drawFittedLine(ctx, "Fingerprint primary · PIN fallback ready", ltx, lockY + lockH * .56, ltw, 600, u * .024, SANS);
		ctx.restore();
		if (localT >= .48) {
			const toastP = easeOutBack(clamp01((localT - .48) / .16));
			const tw2 = bodyW * .86;
			const th2 = Math.round(u * .088);
			const tx2 = sx + (sw - tw2) / 2;
			const ty2 = bodyY + bodyH - th2 - u * .02 + lerp(16, 0, toastP);
			ctx.save();
			ctx.globalAlpha *= clamp01(toastP);
			roundRectPath(ctx, tx2, ty2, tw2, th2, th2 / 2);
			ctx.fillStyle = palette.emerald;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, "✓ Profile & Avatar Saved Instantly", sx + sw / 2, ty2 + th2 / 2, tw2 - 20, 800, u * .026, SANS);
			ctx.restore();
		}
		drawBottomNavAndGesture("Settings");
		const touch = computeTouchMotion(localT, bodyX + bodyW * .72, bodyY + bodyH * .76, bodyX + pad + btnW * .5, divY + u * .024 + btnH * .5, .2, .38, .56);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "savedContacts") {
		const isLabeledMode = localT >= .54;
		const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
			activeTab: "Usage",
			pageTitle: "Saved Contacts",
			pageSub: "Clean cards · Compact or Labeled in Appearance",
			subTabs: [
				"SIM & Usage",
				"Bundles",
				"Saved Contacts"
			],
			activeSubTabFloat: 2
		});
		const togH = Math.round(u * .088);
		roundRectPath(ctx, bodyX, bodyY, bodyW, togH, Math.round(u * .026));
		ctx.fillStyle = palette.cardBg;
		ctx.fill();
		ctx.strokeStyle = palette.cardBorder;
		ctx.lineWidth = 1.2;
		ctx.stroke();
		const segPad = 4;
		const segW = (bodyW - 8) / 2;
		roundRectPath(ctx, bodyX + segPad + (isLabeledMode ? segW : 0), bodyY + segPad, segW, togH - 8, Math.round(u * .02));
		ctx.fillStyle = palette.accent;
		ctx.fill();
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillStyle = isLabeledMode ? palette.textSecondary : "#FFFFFF";
		drawFittedLine(ctx, "Compact (Front Icons)", bodyX + segPad + segW * .5, bodyY + togH / 2, segW - 10, 700, u * .024, SANS);
		ctx.fillStyle = isLabeledMode ? "#FFFFFF" : palette.textSecondary;
		drawFittedLine(ctx, "Labeled (Text Row)", bodyX + segPad + segW * 1.5, bodyY + togH / 2, segW - 10, 700, u * .024, SANS);
		const contactsDemo = [
			{
				initials: "AT",
				name: "Abdi Tariku",
				phone: "+251 94 638 1404 · ETC",
				stat: "4 calls (8m 12s)",
				bg: "#14B8A6"
			},
			{
				initials: "AI",
				name: "Abdu Insta",
				phone: "+251 98 376 7447 · ETC",
				stat: "12 calls (26m)",
				bg: "#2563EB"
			},
			{
				initials: "AG",
				name: "Abel · Gofere Sport",
				phone: "094-009-3173 · ETC",
				stat: "Birthday in 3d",
				bg: "#1D4ED8"
			},
			{
				initials: "AZ",
				name: "Abel · Zembel Promo",
				phone: "+251 93 029 5070 · ETC",
				stat: "No calls logged yet",
				bg: "#65A30D"
			}
		];
		const listTop = bodyY + togH + u * .022;
		const listH = bodyH - togH - u * .022;
		const shown = isLabeledMode ? contactsDemo.slice(0, 3) : contactsDemo;
		const rowGap = Math.round(u * .018);
		const rowH = Math.round((listH - rowGap * (shown.length - 1)) / shown.length);
		shown.forEach((c, idx) => {
			const ry = listTop + idx * (rowH + rowGap);
			const rev = easeOutCubic(clamp01((localT - idx * .06) / .22));
			ctx.save();
			ctx.globalAlpha *= rev;
			roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * .03));
			ctx.fillStyle = palette.cardBg;
			ctx.fill();
			ctx.strokeStyle = palette.cardBorder;
			ctx.lineWidth = 1.2;
			ctx.stroke();
			const ip = Math.round(u * .028);
			const avS = Math.round(Math.min(u * .095, rowH * (isLabeledMode ? .38 : .6)));
			const avX = bodyX + ip;
			const avY = isLabeledMode ? ry + ip : ry + (rowH - avS) / 2;
			roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
			ctx.fillStyle = c.bg;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, c.initials, avX + avS / 2, avY + avS / 2, avS * .72, 800, avS * .42, SANS);
			const tx = avX + avS + u * .024;
			if (!isLabeledMode) {
				const iconS = Math.round(Math.min(u * .076, rowH * .56));
				const iconGap = Math.round(u * .012);
				const iconsTotalW = iconS * 3 + iconGap * 2;
				const tw = bodyW - ip * 2 - avS - u * .028 - iconsTotalW - u * .016;
				ctx.textAlign = "left";
				ctx.textBaseline = "top";
				ctx.fillStyle = palette.textPrimary;
				drawFittedLine(ctx, c.name, tx, ry + rowH * .16, tw, 700, u * .03, SANS);
				ctx.fillStyle = palette.textSecondary;
				drawFittedLine(ctx, c.phone, tx, ry + rowH * .46, tw, 500, u * .022, MONO);
				ctx.fillStyle = idx === 2 ? palette.accent : palette.textMuted;
				drawFittedLine(ctx, c.stat, tx, ry + rowH * .71, tw, 600, u * .02, SANS);
				const icons = [
					"🎁",
					"🕒",
					"👤"
				];
				const ixStart = bodyX + bodyW - ip - iconsTotalW;
				const iy = ry + (rowH - iconS) / 2;
				icons.forEach((glyph, gIdx) => {
					const ix = ixStart + gIdx * (iconS + iconGap);
					roundRectPath(ctx, ix, iy, iconS, iconS, Math.round(iconS * .28));
					ctx.fillStyle = gIdx === 2 ? palette.elevatedBg : palette.shellBg;
					ctx.fill();
					ctx.strokeStyle = palette.cardBorder;
					ctx.lineWidth = 1;
					ctx.stroke();
					ctx.textAlign = "center";
					ctx.textBaseline = "middle";
					ctx.fillStyle = palette.accent;
					drawFittedLine(ctx, glyph, ix + iconS / 2, iy + iconS / 2, iconS * .7, 700, iconS * .46, SANS);
				});
			} else {
				const tw = bodyW - ip * 2 - avS - u * .024;
				ctx.textAlign = "left";
				ctx.textBaseline = "top";
				ctx.fillStyle = palette.textPrimary;
				drawFittedLine(ctx, c.name, tx, avY, tw, 700, u * .031, SANS);
				ctx.fillStyle = palette.textSecondary;
				drawFittedLine(ctx, `${c.phone} · ${c.stat}`, tx, avY + u * .044, tw, 500, u * .021, MONO);
				const labels = [
					"Wish",
					"Schedule",
					"Details"
				];
				const bGap = Math.round(u * .016);
				const bH = Math.round(u * .068);
				const bY = ry + rowH - ip - bH;
				const bW = Math.round((bodyW - ip * 2 - bGap * 2) / 3);
				labels.forEach((lbl, lIdx) => {
					const bx = bodyX + ip + lIdx * (bW + bGap);
					roundRectPath(ctx, bx, bY, bW, bH, Math.round(u * .018));
					ctx.fillStyle = lIdx === 2 ? palette.elevatedBg : palette.shellBg;
					ctx.fill();
					ctx.strokeStyle = palette.cardBorder;
					ctx.lineWidth = 1;
					ctx.stroke();
					ctx.textAlign = "center";
					ctx.textBaseline = "middle";
					ctx.fillStyle = lIdx === 0 ? palette.accent : palette.textPrimary;
					drawFittedLine(ctx, lbl, bx + bW / 2, bY + bH / 2, bW - 10, 700, u * .022, SANS);
				});
			}
			ctx.restore();
		});
		drawBottomNavAndGesture("Usage");
		const touch = computeTouchMotion(localT, bodyX + bodyW * .35, bodyY + bodyH * .48, bodyX + segPad + segW * 1.5, bodyY + togH / 2, .34, .52, .66);
		drawTouchPointer(ctx, touch.x, touch.y, u, {
			visibleAlpha: touch.visibleAlpha,
			pressProgress: touch.pressProgress,
			rippleColor: palette.accent
		});
	}
	if (scene.id === "privacy") {
		const unlocked = localT >= .58;
		const unlockP = easeOutCubic(clamp01((localT - .58) / .2));
		ctx.fillStyle = palette.navy;
		ctx.fillRect(sx, sy + statusH, sw, sh - statusH);
		const cx = sx + sw / 2;
		const topLogoS = Math.round(u * .16);
		const topLogoY = sy + statusH + Math.round(u * .075);
		if (logoImage) {
			roundRectPath(ctx, cx - topLogoS / 2, topLogoY, topLogoS, topLogoS, Math.round(topLogoS * .26));
			ctx.save();
			ctx.clip();
			ctx.drawImage(logoImage, cx - topLogoS / 2, topLogoY, topLogoS, topLogoS);
			ctx.restore();
		}
		ctx.textAlign = "center";
		ctx.textBaseline = "top";
		ctx.fillStyle = unlocked ? palette.emerald : palette.accent;
		drawFittedLine(ctx, unlocked ? "UNLOCKED · 100% ON-DEVICE PRIVACY ✓" : "ENTER 4-DIGIT APP PIN", cx, topLogoY + topLogoS + u * .04, sw * .88, 700, u * .027, SANS);
		ctx.fillStyle = "#FFFFFF";
		drawFittedLine(ctx, APP_NAME, cx, topLogoY + topLogoS + u * .082, sw * .88, 800, u * .056, SANS);
		const pinTimes = [
			.14,
			.26,
			.38,
			.5
		];
		const enteredCount = pinTimes.filter((pt) => localT >= pt).length;
		const dotY = topLogoY + topLogoS + u * .175;
		const dotR = Math.round(u * .02);
		const dotGap = Math.round(u * .078);
		for (let d = 0; d < 4; d += 1) {
			const dx = cx + (d - 1.5) * dotGap;
			ctx.beginPath();
			ctx.arc(dx, dotY, dotR, 0, Math.PI * 2);
			if (d < enteredCount) {
				ctx.fillStyle = unlocked ? palette.emerald : palette.accent;
				ctx.fill();
			} else {
				ctx.strokeStyle = "rgba(255,255,255,0.42)";
				ctx.lineWidth = 2;
				ctx.stroke();
			}
		}
		const padAlpha = 1 - unlockP;
		const padTop = dotY + u * .085;
		const keys = [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9",
			"",
			"0",
			"⌫"
		];
		const kGap = Math.round(u * .036);
		const kSize = Math.min(Math.round(u * .165), Math.round((sh - (padTop - sy) - gestureH - kGap * 4) / 4));
		const gridStartX = cx - (kSize * 3 + kGap * 2) / 2;
		const seqKeys = [
			"2",
			"0",
			"1",
			"9"
		];
		let activeKey = "";
		let activeKeyX = cx;
		let activeKeyY = padTop;
		let activePress = 0;
		pinTimes.forEach((pt, i) => {
			if (localT >= pt - .04 && localT <= pt + .1) {
				activeKey = seqKeys[i];
				activePress = clamp01((localT - pt) / .12);
			}
		});
		if (padAlpha > .02) {
			ctx.save();
			ctx.globalAlpha *= padAlpha;
			keys.forEach((k, idx) => {
				if (!k) return;
				const col = idx % 3;
				const row = Math.floor(idx / 3);
				const kx = gridStartX + col * (kSize + kGap);
				const ky = padTop + row * (kSize + kGap);
				const hit = k === activeKey;
				if (hit) {
					activeKeyX = kx + kSize / 2;
					activeKeyY = ky + kSize / 2;
				}
				roundRectPath(ctx, kx, ky, kSize, kSize, kSize / 2);
				ctx.fillStyle = hit ? palette.accent : "rgba(255,255,255,0.10)";
				ctx.fill();
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillStyle = "#FFFFFF";
				drawFittedLine(ctx, k, kx + kSize / 2, ky + kSize / 2, kSize, 700, kSize * .42, MONO);
			});
			ctx.restore();
		}
		if (unlockP > .02) {
			const hasQr = Boolean(showEndCardQr && qrMatrix);
			ctx.save();
			ctx.globalAlpha *= unlockP;
			const ctaY = dotY + u * (hasQr ? .075 : .11) + (1 - unlockP) * u * .05;
			const cardW = sw * .86;
			const cardH = hasQr ? Math.min(u * .96, sy + sh - gestureH - ctaY - u * .045) : u * .46;
			roundRectPath(ctx, cx - cardW / 2, ctaY, cardW, cardH, Math.round(u * .046));
			ctx.fillStyle = "rgba(255,255,255,0.08)";
			ctx.fill();
			ctx.strokeStyle = "rgba(255,255,255,0.18)";
			ctx.lineWidth = 1.5;
			ctx.stroke();
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			ctx.fillStyle = "rgba(226, 232, 240, 0.88)";
			ctx.font = `500 ${Math.round(u * (hasQr ? .028 : .032))}px ${SANS}`;
			const descH = drawWrappedBlock(ctx, "Calls, contacts & Birr spend stay strictly on your Android device.", cx, ctaY + u * .04, cardW - u * .08, Math.round(u * (hasQr ? .04 : .048)), hasQr ? 2 : 3);
			const pulse = 1 + Math.sin(tSec * 5) * .018;
			const btnW = cardW * .86;
			const btnH = u * .12;
			const btnX = cx - btnW / 2;
			const btnY = ctaY + cardH - u * .21;
			if (hasQr && qrMatrix) {
				const qrAreaTop = ctaY + u * .055 + descH;
				const qrAreaBottom = btnY - u * .03;
				const availH = Math.max(u * .3, qrAreaBottom - qrAreaTop);
				const qrSize = Math.min(u * .39, Math.max(u * .24, availH - u * .085));
				const qrBlockH = qrSize + u * .068;
				const qrTopY = qrAreaTop + Math.max(0, (availH - qrBlockH) / 2);
				drawQrCodeCanvas(ctx, qrMatrix, cx - qrSize / 2, qrTopY, qrSize);
				ctx.textAlign = "center";
				ctx.textBaseline = "top";
				ctx.fillStyle = "#FFB37A";
				drawFittedLine(ctx, qrLabel ? `SCAN · ${qrLabel}` : "SCAN TO DOWNLOAD", cx, qrTopY + qrSize + u * .024, cardW - u * .08, 700, u * .024, MONO);
			}
			ctx.save();
			ctx.translate(cx, btnY + btnH / 2);
			ctx.scale(pulse, pulse);
			ctx.translate(-cx, -(btnY + btnH / 2));
			roundRectPath(ctx, btnX, btnY, btnW, btnH, Math.round(u * .034));
			ctx.fillStyle = palette.accent;
			ctx.fill();
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#FFFFFF";
			drawFittedLine(ctx, ctaText.trim() || `Download v1.0.9`, cx, btnY + btnH / 2, btnW - 20, 800, u * .036, SANS);
			ctx.restore();
			if (socialHandle.trim()) {
				ctx.textBaseline = "top";
				ctx.fillStyle = "rgba(226, 232, 240, 0.78)";
				drawFittedLine(ctx, socialHandle.trim(), cx, btnY + btnH + u * .024, cardW - 16, 600, u * .028, MONO);
			}
			ctx.restore();
		}
		drawSamsungNavBar("rgba(255, 255, 255, 0.58)");
		if (activeKey && padAlpha > .2) drawTouchPointer(ctx, activeKeyX, activeKeyY, u, {
			visibleAlpha: padAlpha,
			pressProgress: activePress,
			rippleColor: palette.accent
		});
	}
	const sheen = ctx.createLinearGradient(sx, sy, sx + sw * .75, sy + sh * .35);
	sheen.addColorStop(0, "rgba(255, 255, 255, 0.07)");
	sheen.addColorStop(.5, "rgba(255, 255, 255, 0.01)");
	sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
	ctx.fillStyle = sheen;
	ctx.fillRect(sx, sy, sw, sh * .4);
	ctx.restore();
	ctx.restore();
	if (captionMode !== "off") {
		const cue = getActiveCaptionCue(captionLinesByScene?.[scene.id] ?? "", localT);
		if (cue && cue.text) {
			const capAlpha = clamp01(easeOutCubic(clamp01(localT / .1)) * (sceneIndex === activeScenes.length - 1 ? 1 : 1 - easeInOutCubic(clamp01((localT - .93) / .07))));
			if (capAlpha > .02) {
				const capFontSize = Math.max(15, Math.round(unit * (isPortrait ? .029 : isSquare ? .025 : .027)));
				const capLineH = Math.round(capFontSize * 1.32);
				const capPadX = Math.round(unit * .028);
				const capPadY = Math.round(unit * .018);
				const maxBoxW = isPortrait ? Math.round(W * .9) : Math.max(240, Math.round(copyW));
				const maxTextW = maxBoxW - capPadX * 2;
				ctx.save();
				ctx.globalAlpha = capAlpha;
				ctx.font = `700 ${capFontSize}px ${SANS}`;
				const lines = wrapTextLines(ctx, cue.text, maxTextW, 2);
				if (lines.length > 0) {
					let widestLine = 0;
					for (const ln of lines) widestLine = Math.max(widestLine, ctx.measureText(ln).width);
					const boxW = Math.min(maxBoxW, Math.round(widestLine + capPadX * 2));
					const boxH = lines.length * capLineH + capPadY * 2;
					const footerSafeTop = H - Math.round(H * (isPortrait ? .062 : .088));
					const boxX = isPortrait ? Math.round((W - boxW) / 2) : copyX;
					const boxY = Math.max(stageTop + 12, footerSafeTop - boxH);
					const boxRadius = Math.max(10, Math.round(unit * .018));
					ctx.save();
					ctx.shadowColor = "rgba(0, 0, 0, 0.36)";
					ctx.shadowBlur = Math.round(unit * .032);
					ctx.shadowOffsetY = Math.round(unit * .008);
					roundRectPath(ctx, boxX, boxY, boxW, boxH, boxRadius);
					ctx.fillStyle = "rgba(6, 12, 26, 0.88)";
					ctx.fill();
					ctx.restore();
					roundRectPath(ctx, boxX, boxY, boxW, boxH, boxRadius);
					ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
					ctx.lineWidth = 1.25;
					ctx.stroke();
					const progBarW = Math.max(12, Math.round((boxW - boxRadius * 1.4) * clamp01(cue.chunkProgress)));
					const progBarH = Math.max(2.5, Math.round(unit * .0038));
					roundRectPath(ctx, boxX + boxRadius * .7, boxY + boxH - progBarH - 2, progBarW, progBarH, progBarH / 2);
					ctx.fillStyle = palette.accent;
					ctx.fill();
					ctx.textBaseline = "top";
					ctx.textAlign = "left";
					const allWords = lines.join(" ").split(/\s+/).filter(Boolean);
					const activeWordIdx = Math.min(Math.max(0, allWords.length - 1), Math.floor(clamp01(cue.chunkProgress) * allWords.length));
					let globalWordCursor = 0;
					lines.forEach((line, lineIdx) => {
						const ly = boxY + capPadY + lineIdx * capLineH;
						const lineWords = line.split(/\s+/).filter(Boolean);
						const lineTotalW = ctx.measureText(line).width;
						let wx = isPortrait ? boxX + (boxW - lineTotalW) / 2 : boxX + capPadX;
						const spaceW = ctx.measureText(" ").width;
						lineWords.forEach((word) => {
							if (globalWordCursor === activeWordIdx) ctx.fillStyle = "#FFD19E";
							else if (globalWordCursor < activeWordIdx) ctx.fillStyle = "#FFFFFF";
							else ctx.fillStyle = "rgba(226, 232, 240, 0.84)";
							ctx.fillText(word, wx, ly);
							wx += ctx.measureText(word).width + spaceW;
							globalWordCursor += 1;
						});
					});
				}
				ctx.restore();
			}
		}
	}
	const footerY = H - Math.round(H * .028);
	ctx.save();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = outerSubColor;
	drawFittedLine(ctx, `${scene.indexLabel} / ${String(activeScenes.length).padStart(2, "0")} · ${scene.shortTitle}`, padX, footerY, contentW * .58, 600, Math.round(unit * .019), MONO);
	ctx.textAlign = "right";
	drawFittedLine(ctx, socialHandle.trim() || "Call Analyzer - ETH", W - padX, footerY, contentW * .36, 600, Math.round(unit * .019), MONO);
	ctx.restore();
}
// src/components/PromoVideoStudio.tsx
var FEATURE_CATALOG = [
	{
		id: "hook",
		shortTitle: "Brand Hook",
		durationSec: 3.5
	},
	{
		id: "tariffs",
		shortTitle: "Dual-SIM & Birr",
		durationSec: 3.6
	},
	{
		id: "topCallers",
		shortTitle: "Top Callers",
		durationSec: 3.8
	},
	{
		id: "trends",
		shortTitle: "Talk-Time Trends",
		durationSec: 3.8
	},
	{
		id: "ussd",
		shortTitle: "Carrier USSD",
		durationSec: 3.6
	},
	{
		id: "hotlines",
		shortTitle: "Emergency 991/907",
		durationSec: 3.8
	},
	{
		id: "streaks",
		shortTitle: "Streaks & Badges",
		durationSec: 3.8
	},
	{
		id: "calendar",
		shortTitle: "Ethiopian Calendar",
		durationSec: 3.8
	},
	{
		id: "birthdayWish",
		shortTitle: "Birthday & Wishes",
		durationSec: 4
	},
	{
		id: "missedReminders",
		shortTitle: "Callback & Quiet",
		durationSec: 4
	},
	{
		id: "reports",
		shortTitle: "PDF, CSV & Backup",
		durationSec: 3.6
	},
	{
		id: "profileSetup",
		shortTitle: "Profile & Auto Lock",
		durationSec: 3.8
	},
	{
		id: "savedContacts",
		shortTitle: "Saved Contacts UI",
		durationSec: 3.8
	},
	{
		id: "privacy",
		shortTitle: "Privacy, PIN & CTA",
		durationSec: 3.8
	}
];
var ALL_FEATURE_IDS = FEATURE_CATALOG.map((f) => f.id);
var DEFAULT_FEATURE_HEADLINE = "Know every call. Track every Birr.";
var PROMO_PRESETS = [
	{
		id: "all",
		label: `All (${FEATURE_CATALOG.length})`,
		features: ALL_FEATURE_IDS
	},
	{
		id: "v109",
		label: `v${APP_VERSION} New (19s)`,
		features: [
			"hook",
			"profileSetup",
			"savedContacts",
			"trends",
			"privacy"
		]
	},
	{
		id: "quick",
		label: "Quick Reel (15s)",
		features: [
			"hook",
			"tariffs",
			"calendar",
			"privacy"
		]
	},
	{
		id: "highlights",
		label: "Highlights (26s)",
		features: [
			"hook",
			"tariffs",
			"topCallers",
			"calendar",
			"birthdayWish",
			"missedReminders",
			"privacy"
		]
	},
	{
		id: "analytics",
		label: "Calls & Birr",
		features: [
			"hook",
			"tariffs",
			"topCallers",
			"trends",
			"ussd",
			"privacy"
		]
	},
	{
		id: "relationships",
		label: "Calendar & Wishes",
		features: [
			"hook",
			"calendar",
			"birthdayWish",
			"missedReminders",
			"streaks",
			"privacy"
		]
	},
	{
		id: "safety",
		label: "Safety & Export",
		features: [
			"hook",
			"hotlines",
			"missedReminders",
			"reports",
			"privacy"
		]
	}
];
var ASPECT_CONFIG = {
	"19.5:9": {
		label: "19.5:9 Phone",
		shortLabel: "Phone",
		platformHint: "Real Android Phone (1080×2340)",
		width: 1080,
		height: 2340
	},
	"9:16": {
		label: "9:16 Vertical",
		shortLabel: "9:16",
		platformHint: "TikTok, Reels, Shorts, Telegram Story",
		width: 1080,
		height: 1920
	},
	"1:1": {
		label: "1:1 Square",
		shortLabel: "1:1",
		platformHint: "Telegram Post, Instagram Feed, Facebook",
		width: 1080,
		height: 1080
	},
	"16:9": {
		label: "16:9 Wide",
		shortLabel: "16:9",
		platformHint: "YouTube, LinkedIn, X",
		width: 1920,
		height: 1080
	}
};
var PALETTES = {
	navy: {
		label: "Brand Navy",
		bgTop: "#08246B",
		bgBottom: "#06153D",
		shellBg: "#F5F7FA",
		shellBorder: "rgba(255, 255, 255, 0.22)",
		cardBg: "#FFFFFF",
		cardBorder: "#DDE4EA",
		elevatedBg: "#F1F5F9",
		tabTrackBg: "#EEF2F6",
		textPrimary: "#08246B",
		textSecondary: "#4B5563",
		textMuted: "#8A93A0",
		accent: "#FF6A00",
		navy: "#08246B",
		blue: "#4FA3F7",
		emerald: "#10B981",
		danger: "#EF4444",
		isLightShell: true
	},
	obsidian: {
		label: "Obsidian Dark",
		bgTop: "#111214",
		bgBottom: "#16181D",
		shellBg: "#111214",
		shellBorder: "#2A2F3A",
		cardBg: "#1B1D22",
		cardBorder: "#242830",
		elevatedBg: "#23262D",
		tabTrackBg: "#16181D",
		textPrimary: "#FFFFFF",
		textSecondary: "#A1A9B8",
		textMuted: "#6B7280",
		accent: "#FF6A00",
		navy: "#08246B",
		blue: "#4FA3F7",
		emerald: "#10B981",
		danger: "#F87171",
		isLightShell: false
	},
	bright: {
		label: "Clean Bright",
		bgTop: "#F5F7FA",
		bgBottom: "#E7EDF4",
		shellBg: "#F5F7FA",
		shellBorder: "#DDE4EA",
		cardBg: "#FFFFFF",
		cardBorder: "#DDE4EA",
		elevatedBg: "#F1F5F9",
		tabTrackBg: "#EEF2F6",
		textPrimary: "#08246B",
		textSecondary: "#4B5563",
		textMuted: "#8A93A0",
		accent: "#FF6A00",
		navy: "#08246B",
		blue: "#2563EB",
		emerald: "#059669",
		danger: "#DC2626",
		isLightShell: true
	}
};
function getSupportedRecorderMimeCandidates() {
	if (typeof MediaRecorder === "undefined") return [{
		mimeType: "",
		ext: "webm"
	}];
	const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
	const supported = (/Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Android/i.test(ua) ? [
		{
			mime: "video/mp4;codecs=avc1",
			ext: "mp4"
		},
		{
			mime: "video/mp4",
			ext: "mp4"
		},
		{
			mime: "video/webm;codecs=vp8",
			ext: "webm"
		},
		{
			mime: "video/webm",
			ext: "webm"
		}
	] : [
		{
			mime: "video/webm;codecs=vp8",
			ext: "webm"
		},
		{
			mime: "video/webm",
			ext: "webm"
		},
		{
			mime: "video/webm;codecs=vp9",
			ext: "webm"
		},
		{
			mime: "video/mp4;codecs=avc1",
			ext: "mp4"
		},
		{
			mime: "video/mp4",
			ext: "mp4"
		}
	]).filter((c) => typeof MediaRecorder.isTypeSupported === "function" && MediaRecorder.isTypeSupported(c.mime)).map((c) => ({
		mimeType: c.mime,
		ext: c.ext
	}));
	return supported.length > 0 ? [...supported, {
		mimeType: "",
		ext: "webm"
	}] : [{
		mimeType: "",
		ext: "webm"
	}];
}
async function findSupportedAvcConfig(width, height, framerate, bitrate) {
	if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined") return null;
	const safeW = width % 2 === 0 ? width : width - 1;
	const safeH = height % 2 === 0 ? height : height - 1;
	const codecs = [
		"avc1.640032",
		"avc1.4d0032",
		"avc1.420028",
		"avc1.4d002a",
		"avc1.64002a",
		"avc1.42E01F",
		"avc1.42001f",
		"avc1.4D401F"
	];
	for (const hardwareAcceleration of ["no-preference", "prefer-software"]) for (const codec of codecs) {
		const config = {
			codec,
			width: safeW,
			height: safeH,
			bitrate,
			framerate,
			hardwareAcceleration,
			avc: { format: "avc" }
		};
		try {
			const res = await VideoEncoder.isConfigSupported(config);
			if (res.supported) return res.config ?? config;
		} catch {}
	}
	return null;
}
function triggerDirectWebDownload(url, filename) {
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.rel = "noopener";
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}
function canvasToPngBlob(canvas) {
	return new Promise((resolve, reject) => {
		const fallbackToDataUrl = () => {
			try {
				const base64 = canvas.toDataURL("image/png").split(",")[1] ?? "";
				if (!base64) {
					reject(/* @__PURE__ */ new Error("Could not encode PNG cover."));
					return;
				}
				const binary = atob(base64);
				const bytes = new Uint8Array(binary.length);
				for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
				resolve(new Blob([bytes], { type: "image/png" }));
			} catch (err) {
				reject(err instanceof Error ? err : /* @__PURE__ */ new Error("Could not encode PNG cover."));
			}
		};
		if (typeof canvas.toBlob === "function") canvas.toBlob((blob) => {
			if (blob) resolve(blob);
			else fallbackToDataUrl();
		}, "image/png");
		else fallbackToDataUrl();
	});
}
function formatBytesLabel(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
	return `${(bytes / 1048576).toFixed(1)} MB`;
}
function PromoVideoStudio() {
	const { showNotice } = useCalls();
	const [studioTab, setStudioTab] = (0, import_react.useState)("story");
	const [contentType, setContentType] = (0, import_react.useState)("story");
	const [selectedStoryId, setSelectedStoryId] = (0, import_react.useState)("interview");
	const [selectedShotCraftPackId, setSelectedShotCraftPackId] = (0, import_react.useState)("launchHero");
	const [selectedExplainerPackId, setSelectedExplainerPackId] = (0, import_react.useState)("highEnergy");
	const [aspect, setAspect] = (0, import_react.useState)("9:16");
	const [exportQuality, setExportQuality] = (0, import_react.useState)(() => isNativeCapacitor() || typeof window !== "undefined" && window.innerWidth < 768 ? "720p" : "1080p");
	const [paletteKey, setPaletteKey] = (0, import_react.useState)("navy");
	const [selectedFeatures, setSelectedFeatures] = (0, import_react.useState)(ALL_FEATURE_IDS);
	const [headline, setHeadline] = (0, import_react.useState)(() => getPromoStoryById("interview").defaultHeadline);
	const [ctaText, setCtaText] = (0, import_react.useState)(`Download v${APP_VERSION} for Android`);
	const [socialHandle, setSocialHandle] = (0, import_react.useState)("@callanalyzer_eth");
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [currentTimeSec, setCurrentTimeSec] = (0, import_react.useState)(0);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [exportProgress, setExportProgress] = (0, import_react.useState)(0);
	const [exportStageLabel, setExportStageLabel] = (0, import_react.useState)("Encoding MP4");
	const [exportError, setExportError] = (0, import_react.useState)(null);
	const [isFullscreen, setIsFullscreen] = (0, import_react.useState)(false);
	const [scenesDrawerOpen, setScenesDrawerOpen] = (0, import_react.useState)(false);
	const [copyDrawerOpen, setCopyDrawerOpen] = (0, import_react.useState)(false);
	const [featureChecklistOpen, setFeatureChecklistOpen] = (0, import_react.useState)(false);
	const [coversDrawerOpen, setCoversDrawerOpen] = (0, import_react.useState)(false);
	const [socialCaptionDrawerOpen, setSocialCaptionDrawerOpen] = (0, import_react.useState)(false);
	const [readyExport, setReadyExport] = (0, import_react.useState)(null);
	const [musicPreset, setMusicPreset] = (0, import_react.useState)("none");
	const [customMusicBuffer, setCustomMusicBuffer] = (0, import_react.useState)(null);
	const [customMusicName, setCustomMusicName] = (0, import_react.useState)(null);
	const [musicVolume, setMusicVolume] = (0, import_react.useState)(.38);
	const [autoDuck, setAutoDuck] = (0, import_react.useState)(true);
	const [narrationBuffer, setNarrationBuffer] = (0, import_react.useState)(null);
	const [narrationLabel, setNarrationLabel] = (0, import_react.useState)(null);
	const [sceneNarrationClips, setSceneNarrationClips] = (0, import_react.useState)(null);
	const [syncVideoToVoice, setSyncVideoToVoice] = (0, import_react.useState)(true);
	const [narrationVolume, setNarrationVolume] = (0, import_react.useState)(1);
	const [previewMuted, setPreviewMuted] = (0, import_react.useState)(false);
	const [mixedPreviewBuffer, setMixedPreviewBuffer] = (0, import_react.useState)(null);
	const [captionMode, setCaptionMode] = (0, import_react.useState)("off");
	const [uiSfxEnabled, setUiSfxEnabled] = (0, import_react.useState)(true);
	const [showEndCardQr, setShowEndCardQr] = (0, import_react.useState)(true);
	const [ctaUrl, setCtaUrl] = (0, import_react.useState)(APP_TELEGRAM_URL);
	const [socialCaptionLang, setSocialCaptionLang] = (0, import_react.useState)("both");
	const [copiedSocialCaption, setCopiedSocialCaption] = (0, import_react.useState)(false);
	const [liveCaptionScripts, setLiveCaptionScripts] = (0, import_react.useState)({
		en: {},
		am: {}
	});
	const canvasRef = (0, import_react.useRef)(null);
	const readyCardRef = (0, import_react.useRef)(null);
	const logoImgRef = (0, import_react.useRef)(null);
	const [logoLoaded, setLogoLoaded] = (0, import_react.useState)(false);
	const timeRef = (0, import_react.useRef)(0);
	const rafRef = (0, import_react.useRef)(null);
	const lastFrameTsRef = (0, import_react.useRef)(null);
	const recorderRef = (0, import_react.useRef)(null);
	const stopTimeoutRef = (0, import_react.useRef)(null);
	const activeEncoderRef = (0, import_react.useRef)(null);
	const exportCancelledRef = (0, import_react.useRef)(false);
	const readyExportUrlRef = (0, import_react.useRef)(null);
	const mountedRef = (0, import_react.useRef)(true);
	const previewAudioCtxRef = (0, import_react.useRef)(null);
	const previewAudioSrcRef = (0, import_react.useRef)(null);
	const audioClockAnchorRef = (0, import_react.useRef)(null);
	const pendingRestartOnMixRef = (0, import_react.useRef)(false);
	const exportAudioCtxRef = (0, import_react.useRef)(null);
	const exportAudioSrcRef = (0, import_react.useRef)(null);
	const activeStory = (0, import_react.useMemo)(() => getPromoStoryById(selectedStoryId), [selectedStoryId]);
	const activeShotCraftPack = (0, import_react.useMemo)(() => getPromoShotCraftPackById(selectedShotCraftPackId), [selectedShotCraftPackId]);
	const activeExplainerPack = (0, import_react.useMemo)(() => getPromoExplainerPackById(selectedExplainerPackId), [selectedExplainerPackId]);
	const exportFileStem = (0, import_react.useMemo)(() => {
		const aspectSlug = aspect.replace(":", "x").replace(".", "-");
		if (contentType === "story") return `call-analyzer-story-${activeStory.id}-${aspectSlug}`;
		if (contentType === "shotcraft") return `call-analyzer-shotcraft-${activeShotCraftPack.id}-${aspectSlug}`;
		if (contentType === "explainer") return `call-analyzer-explainer-${activeExplainerPack.id}-${aspectSlug}`;
		return `call-analyzer-promo-${aspectSlug}`;
	}, [
		activeExplainerPack.id,
		activeShotCraftPack.id,
		activeStory.id,
		aspect,
		contentType
	]);
	const safeQrUrl = (0, import_react.useMemo)(() => sanitizePromoQrUrl(ctaUrl), [ctaUrl]);
	const qrMatrix = (0, import_react.useMemo)(() => showEndCardQr && safeQrUrl ? buildPromoQrMatrix(safeQrUrl) : null, [safeQrUrl, showEndCardQr]);
	const qrDisplayLabel = (0, import_react.useMemo)(() => safeQrUrl ? formatPromoQrDisplayLabel(safeQrUrl) : "", [safeQrUrl]);
	const captionLinesByScene = (0, import_react.useMemo)(() => {
		if (captionMode === "off") return {};
		if (captionMode === "am") return {
			...AMHARIC_SCENE_LINES,
			...liveCaptionScripts.am
		};
		return {
			...ENGLISH_SCENE_LINES,
			...ENGLISH_INTERACTIVE_DUO_LINES,
			...liveCaptionScripts.en
		};
	}, [captionMode, liveCaptionScripts]);
	const socialPostCaption = (0, import_react.useMemo)(() => buildSocialPostCaption({
		contentType,
		storyId: selectedStoryId,
		shotCraftPackId: selectedShotCraftPackId,
		explainerPackId: selectedExplainerPackId,
		ctaText,
		downloadUrl: ctaUrl,
		socialHandle,
		lang: socialCaptionLang
	}), [
		contentType,
		ctaText,
		ctaUrl,
		selectedExplainerPackId,
		selectedShotCraftPackId,
		selectedStoryId,
		socialCaptionLang,
		socialHandle
	]);
	const hasActiveAudio = uiSfxEnabled || (musicPreset === "custom" ? Boolean(customMusicBuffer) : musicPreset !== "none") || Boolean(narrationBuffer) || Boolean(sceneNarrationClips && Object.keys(sceneNarrationClips).length > 0);
	const { activeScenes, totalDurationSec, isSceneSyncedVoice } = (0, import_react.useMemo)(() => {
		let list;
		if (contentType === "story") list = activeStory.scenes;
		else if (contentType === "shotcraft") list = activeShotCraftPack.scenes.map((s) => ({
			id: s.id,
			shortTitle: s.shortTitle,
			durationSec: s.durationSec
		}));
		else if (contentType === "explainer") list = activeExplainerPack.scenes.map((s) => ({
			id: s.id,
			shortTitle: s.shortTitle,
			durationSec: s.durationSec
		}));
		else {
			const selectedSet = new Set(selectedFeatures);
			const ordered = FEATURE_CATALOG.filter((f) => selectedSet.has(f.id));
			list = ordered.length > 0 ? ordered : [FEATURE_CATALOG[0]];
		}
		const hasMatchedSceneClips = Boolean(syncVideoToVoice && sceneNarrationClips && list.some((tpl) => Boolean(sceneNarrationClips[tpl.id])));
		let durations;
		if (hasMatchedSceneClips && sceneNarrationClips) durations = list.map((tpl) => {
			const clip = sceneNarrationClips[tpl.id];
			return clip ? computeSyncedSceneDuration(clip.duration) : tpl.durationSec;
		});
		else if (syncVideoToVoice && narrationBuffer) {
			const baseTotal = list.reduce((acc, tpl) => acc + tpl.durationSec, 0);
			const targetTotal = Math.max(list.length * 1.6, Number((narrationBuffer.duration + PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC + PROMO_CONTINUOUS_VOICE_TAIL_PAD_SEC).toFixed(2)));
			let running = 0;
			durations = list.map((tpl, idx) => {
				if (idx === list.length - 1) return Math.max(1.4, Number((targetTotal - running).toFixed(2)));
				const scaled = Math.max(1.4, Number((tpl.durationSec / baseTotal * targetTotal).toFixed(2)));
				running += scaled;
				return scaled;
			});
		} else durations = list.map((tpl) => tpl.durationSec);
		let cursor = 0;
		return {
			activeScenes: list.map((tpl, idx) => {
				const durationSec = durations[idx];
				const startSec = cursor;
				const endSec = Number((cursor + durationSec).toFixed(3));
				cursor = endSec;
				return {
					...tpl,
					durationSec,
					indexLabel: String(idx + 1).padStart(2, "0"),
					startSec,
					endSec
				};
			}),
			totalDurationSec: cursor,
			isSceneSyncedVoice: hasMatchedSceneClips
		};
	}, [
		activeExplainerPack.scenes,
		activeShotCraftPack.scenes,
		activeStory.scenes,
		contentType,
		narrationBuffer,
		sceneNarrationClips,
		selectedFeatures,
		syncVideoToVoice
	]);
	const activeSceneIds = (0, import_react.useMemo)(() => activeScenes.map((s) => s.id), [activeScenes]);
	const handleSelectContentType = (0, import_react.useCallback)((nextType) => {
		if (nextType === contentType) return;
		triggerHaptic("tap");
		setPlaying(false);
		setContentType(nextType);
		setHeadline(nextType === "story" ? activeStory.defaultHeadline : nextType === "shotcraft" ? activeShotCraftPack.defaultHeadline : nextType === "explainer" ? activeExplainerPack.defaultHeadline : DEFAULT_FEATURE_HEADLINE);
		setNarrationBuffer(null);
		setNarrationLabel(null);
		setSceneNarrationClips(null);
		timeRef.current = 0;
		setCurrentTimeSec(0);
	}, [
		activeExplainerPack.defaultHeadline,
		activeShotCraftPack.defaultHeadline,
		activeStory.defaultHeadline,
		contentType
	]);
	const handleSelectStory = (0, import_react.useCallback)((nextStoryId) => {
		triggerHaptic("tap");
		setPlaying(false);
		const story = getPromoStoryById(nextStoryId);
		setSelectedStoryId(nextStoryId);
		setHeadline(story.defaultHeadline);
		setNarrationBuffer(null);
		setNarrationLabel(null);
		setSceneNarrationClips(null);
		timeRef.current = 0;
		setCurrentTimeSec(0);
	}, []);
	const handleSelectShotCraftPack = (0, import_react.useCallback)((nextPackId) => {
		triggerHaptic("tap");
		setPlaying(false);
		const pack = getPromoShotCraftPackById(nextPackId);
		setSelectedShotCraftPackId(nextPackId);
		setHeadline(pack.defaultHeadline);
		setNarrationBuffer(null);
		setNarrationLabel(null);
		setSceneNarrationClips(null);
		timeRef.current = 0;
		setCurrentTimeSec(0);
	}, []);
	const handleSelectExplainerPack = (0, import_react.useCallback)((nextPackId) => {
		triggerHaptic("tap");
		setPlaying(false);
		const pack = getPromoExplainerPackById(nextPackId);
		setSelectedExplainerPackId(nextPackId);
		setHeadline(pack.defaultHeadline);
		setNarrationBuffer(null);
		setNarrationLabel(null);
		setSceneNarrationClips(null);
		timeRef.current = 0;
		setCurrentTimeSec(0);
	}, []);
	const scheduledNarrationClips = (0, import_react.useMemo)(() => {
		if (!isSceneSyncedVoice || !sceneNarrationClips) return null;
		const clips = [];
		for (const sc of activeScenes) {
			const clip = sceneNarrationClips[sc.id];
			if (clip) clips.push({
				startSec: sc.startSec + PROMO_SCENE_VOICE_LEAD_IN_SEC,
				buffer: clip
			});
		}
		return clips.length > 0 ? clips : null;
	}, [
		activeScenes,
		isSceneSyncedVoice,
		sceneNarrationClips
	]);
	(0, import_react.useEffect)(() => {
		if (timeRef.current >= totalDurationSec) {
			timeRef.current = 0;
			setCurrentTimeSec(0);
		}
	}, [totalDurationSec]);
	(0, import_react.useEffect)(() => {
		const img = new Image();
		img.onload = () => {
			logoImgRef.current = img;
			setLogoLoaded(true);
		};
		img.src = "/logo.png";
	}, []);
	const baseAspectCfg = ASPECT_CONFIG[aspect];
	const aspectCfg = (0, import_react.useMemo)(() => {
		const scale = exportQuality === "720p" ? 2 / 3 : 1;
		return {
			...baseAspectCfg,
			width: Math.round(baseAspectCfg.width * scale),
			height: Math.round(baseAspectCfg.height * scale)
		};
	}, [baseAspectCfg, exportQuality]);
	const palette = PALETTES[paletteKey];
	const toggleFeature = (0, import_react.useCallback)((id) => {
		triggerHaptic("tap");
		setSelectedFeatures((prev) => {
			if (prev.includes(id)) {
				if (prev.length <= 1) {
					showNotice("Keep at least one feature scene selected.");
					return prev;
				}
				return prev.filter((item) => item !== id);
			}
			return ALL_FEATURE_IDS.filter((f) => f === id || prev.includes(f));
		});
	}, [showNotice]);
	const applyPreset = (0, import_react.useCallback)((features) => {
		triggerHaptic("tap");
		setSelectedFeatures(features);
		timeRef.current = 0;
		setCurrentTimeSec(0);
	}, []);
	const renderFrame = (0, import_react.useCallback)((tSec) => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const W = aspectCfg.width;
		const H = aspectCfg.height;
		if (canvas.width !== W || canvas.height !== H) {
			canvas.width = W;
			canvas.height = H;
		}
		renderPromoFrame({
			ctx,
			width: W,
			height: H,
			tSec,
			activeScenes,
			totalDurationSec,
			paletteKey,
			palette,
			headline,
			ctaText,
			socialHandle,
			logoImage: logoLoaded ? logoImgRef.current : null,
			captionMode,
			captionLinesByScene,
			showEndCardQr,
			qrMatrix,
			qrLabel: qrDisplayLabel
		});
	}, [
		activeScenes,
		aspectCfg.height,
		aspectCfg.width,
		captionLinesByScene,
		captionMode,
		ctaText,
		headline,
		logoLoaded,
		palette,
		paletteKey,
		qrDisplayLabel,
		qrMatrix,
		showEndCardQr,
		socialHandle,
		totalDurationSec
	]);
	const ensurePreviewAudioUnlocked = (0, import_react.useCallback)(() => {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		if (!previewAudioCtxRef.current || previewAudioCtxRef.current.state === "closed") previewAudioCtxRef.current = new AudioCtx();
		const ctx = previewAudioCtxRef.current;
		if (ctx.state === "suspended") ctx.resume().catch(() => void 0);
		return ctx;
	}, []);
	const stopPreviewAudio = (0, import_react.useCallback)(() => {
		audioClockAnchorRef.current = null;
		if (previewAudioSrcRef.current) {
			try {
				previewAudioSrcRef.current.stop();
				previewAudioSrcRef.current.disconnect();
			} catch {}
			previewAudioSrcRef.current = null;
		}
	}, []);
	const startPreviewAudioAt = (0, import_react.useCallback)((offsetSec) => {
		stopPreviewAudio();
		if (previewMuted || !mixedPreviewBuffer || exporting) return;
		const ctx = ensurePreviewAudioUnlocked();
		if (!ctx) return;
		try {
			const src = ctx.createBufferSource();
			src.buffer = mixedPreviewBuffer;
			src.connect(ctx.destination);
			const safeOffset = Math.max(0, Math.min(Math.max(0, mixedPreviewBuffer.duration - .04), offsetSec));
			const anchorCtxTime = ctx.currentTime;
			src.start(0, safeOffset);
			previewAudioSrcRef.current = src;
			audioClockAnchorRef.current = {
				ctxStartTime: anchorCtxTime,
				trackOffsetSec: safeOffset
			};
		} catch {}
	}, [
		ensurePreviewAudioUnlocked,
		exporting,
		mixedPreviewBuffer,
		previewMuted,
		stopPreviewAudio
	]);
	const promoSfxEvents = (0, import_react.useMemo)(() => uiSfxEnabled ? buildPromoSfxTimeline(activeScenes) : void 0, [activeScenes, uiSfxEnabled]);
	(0, import_react.useEffect)(() => {
		if (!hasActiveAudio) {
			stopPreviewAudio();
			setMixedPreviewBuffer(null);
			return;
		}
		let cancelled = false;
		const timer = window.setTimeout(() => {
			mixPromoAudioToBuffer({
				durationSec: totalDurationSec,
				musicPreset,
				customMusicBuffer,
				musicVolume,
				narrationBuffer,
				scheduledNarrationClips,
				narrationVolume,
				autoDuck,
				sfxEvents: promoSfxEvents,
				sfxVolume: uiSfxEnabled ? .52 : 0
			}).then((buf) => {
				if (cancelled) return;
				if (pendingRestartOnMixRef.current) {
					pendingRestartOnMixRef.current = false;
					timeRef.current = 0;
					setCurrentTimeSec(0);
				}
				setMixedPreviewBuffer(buf);
			}).catch(() => {
				if (!cancelled) setMixedPreviewBuffer(null);
			});
		}, 90);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		autoDuck,
		customMusicBuffer,
		hasActiveAudio,
		musicPreset,
		musicVolume,
		narrationBuffer,
		narrationVolume,
		promoSfxEvents,
		scheduledNarrationClips,
		stopPreviewAudio,
		totalDurationSec,
		uiSfxEnabled
	]);
	(0, import_react.useEffect)(() => {
		renderFrame(timeRef.current);
	}, [renderFrame]);
	(0, import_react.useEffect)(() => {
		if (!playing || exporting) {
			stopPreviewAudio();
			if (rafRef.current !== null) {
				cancelAnimationFrame(rafRef.current);
				rafRef.current = null;
			}
			lastFrameTsRef.current = null;
			return;
		}
		startPreviewAudioAt(timeRef.current);
		const tick = (now) => {
			const prev = lastFrameTsRef.current ?? now;
			const dtSec = Math.min(.1, Math.max(0, (now - prev) / 1e3));
			lastFrameTsRef.current = now;
			const audioCtx = previewAudioCtxRef.current;
			const anchor = audioClockAnchorRef.current;
			let rawNext;
			if (previewAudioSrcRef.current && audioCtx && anchor && audioCtx.state === "running") rawNext = anchor.trackOffsetSec + Math.max(0, audioCtx.currentTime - anchor.ctxStartTime);
			else rawNext = timeRef.current + dtSec;
			const wrapped = rawNext >= totalDurationSec;
			const next = wrapped ? rawNext % totalDurationSec : rawNext;
			timeRef.current = next;
			setCurrentTimeSec(next);
			renderFrame(next);
			if (wrapped) startPreviewAudioAt(0);
			rafRef.current = requestAnimationFrame(tick);
		};
		rafRef.current = requestAnimationFrame(tick);
		return () => {
			stopPreviewAudio();
			if (rafRef.current !== null) {
				cancelAnimationFrame(rafRef.current);
				rafRef.current = null;
			}
			lastFrameTsRef.current = null;
		};
	}, [
		exporting,
		playing,
		renderFrame,
		startPreviewAudioAt,
		stopPreviewAudio,
		totalDurationSec
	]);
	const handleSeek = (0, import_react.useCallback)((nextSec) => {
		const clamped = Math.max(0, Math.min(totalDurationSec - .01, nextSec));
		timeRef.current = clamped;
		setCurrentTimeSec(clamped);
		renderFrame(clamped);
		if (playing && !exporting) startPreviewAudioAt(clamped);
	}, [
		exporting,
		playing,
		renderFrame,
		startPreviewAudioAt,
		totalDurationSec
	]);
	const setReadyExportAsset = (0, import_react.useCallback)((next) => {
		if (readyExportUrlRef.current && readyExportUrlRef.current !== next?.url) URL.revokeObjectURL(readyExportUrlRef.current);
		readyExportUrlRef.current = next?.url ?? null;
		setReadyExport(next);
		if (next) window.setTimeout(() => {
			readyCardRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "nearest"
			});
		}, 80);
	}, []);
	const deliverExportBlob = (0, import_react.useCallback)(async (asset, openShareOnNative) => {
		setExportError(null);
		if (!isNativeCapacitor()) try {
			triggerDirectWebDownload(asset.url, asset.filename);
			showNotice(`${asset.kind === "video" ? "Video" : "PNG"} ready (${asset.sizeLabel}). If your browser blocked auto-download, tap Save below.`, "success");
			return;
		} catch {}
		try {
			const bytes = new Uint8Array(await asset.blob.arrayBuffer());
			const result = await saveAndShareBytes(asset.filename, bytes, asset.mimeType, asset.filename, openShareOnNative);
			if (result === "native") {
				const folderLabel = asset.kind === "video" ? "Movies / Gallery" : "Pictures / Gallery";
				showNotice(`Saved ${asset.filename} to ${folderLabel}.`, "success");
			} else if (result === "shared") showNotice(`Ready to share ${asset.filename}.`, "success");
			else showNotice(`${asset.kind === "video" ? "Promo video" : "Poster PNG"} ready (${asset.sizeLabel}). If it didn't auto-save, tap Save below.`, "success");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not save file.";
			setExportError(`${msg} Use Save or Share below.`);
			showNotice(`${msg} Use Save below.`);
		}
	}, [showNotice]);
	const handleShareReadyExport = (0, import_react.useCallback)(async () => {
		if (!readyExport) return;
		triggerHaptic("tap");
		if (isNativeCapacitor()) {
			await deliverExportBlob(readyExport, true);
			return;
		}
		if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
			const file = new File([readyExport.blob], readyExport.filename, { type: readyExport.mimeType.split(";")[0] || readyExport.mimeType });
			if (typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] })) {
				await navigator.share({
					files: [file],
					title: `${APP_NAME} Promo`
				});
				return;
			}
		} catch (err) {
			if (err?.name === "AbortError") return;
		}
		try {
			await Share.share({
				title: `${APP_NAME} Promo`,
				text: `${APP_NAME} social promo (${aspect})`
			});
		} catch {
			showNotice("Tap Save File to download to your device.");
		}
	}, [
		aspect,
		deliverExportBlob,
		readyExport,
		showNotice
	]);
	const handleDownloadPoster = (0, import_react.useCallback)(async (mode = "current") => {
		triggerHaptic("tap");
		setExportError(null);
		const canvas = canvasRef.current;
		if (!canvas) return;
		const restoreSec = timeRef.current;
		try {
			const firstScene = activeScenes[0];
			const targetSec = mode === "hero" && firstScene ? Math.min(totalDurationSec - .05, firstScene.startSec + firstScene.durationSec * .48) : restoreSec;
			renderFrame(targetSec);
			const blob = await canvasToPngBlob(canvas);
			if (mode === "hero") renderFrame(restoreSec);
			const asset = {
				kind: "image",
				url: URL.createObjectURL(blob),
				blob,
				filename: `${exportFileStem}${mode === "hero" ? "-cover" : "-frame"}.png`,
				mimeType: "image/png",
				sizeLabel: formatBytesLabel(blob.size)
			};
			setReadyExportAsset(asset);
			await deliverExportBlob(asset, true);
		} catch (err) {
			if (mode === "hero") renderFrame(restoreSec);
			const msg = err instanceof Error ? err.message : "Could not export PNG cover.";
			setExportError(msg);
			showNotice(msg);
		}
	}, [
		activeScenes,
		deliverExportBlob,
		exportFileStem,
		renderFrame,
		setReadyExportAsset,
		showNotice,
		totalDurationSec
	]);
	const handleCopySocialCaption = (0, import_react.useCallback)(async () => {
		triggerHaptic("tap");
		try {
			if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") await navigator.clipboard.writeText(socialPostCaption);
			else {
				const ta = document.createElement("textarea");
				ta.value = socialPostCaption;
				ta.style.position = "fixed";
				ta.style.opacity = "0";
				document.body.appendChild(ta);
				ta.select();
				document.execCommand("copy");
				document.body.removeChild(ta);
			}
			setCopiedSocialCaption(true);
			showNotice("Social caption & hashtags copied.", "success");
			window.setTimeout(() => setCopiedSocialCaption(false), 1800);
		} catch {
			showNotice("Could not copy automatically — select the text box to copy.");
		}
	}, [showNotice, socialPostCaption]);
	const handleCancelExport = (0, import_react.useCallback)(() => {
		exportCancelledRef.current = true;
		if (rafRef.current !== null) {
			cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
		}
		if (stopTimeoutRef.current !== null) {
			window.clearTimeout(stopTimeoutRef.current);
			stopTimeoutRef.current = null;
		}
		if (activeEncoderRef.current) {
			try {
				if (activeEncoderRef.current.state !== "closed") activeEncoderRef.current.close();
			} catch {}
			activeEncoderRef.current = null;
		}
		if (exportAudioSrcRef.current) {
			try {
				exportAudioSrcRef.current.stop();
				exportAudioSrcRef.current.disconnect();
			} catch {}
			exportAudioSrcRef.current = null;
		}
		if (exportAudioCtxRef.current) {
			exportAudioCtxRef.current.close().catch(() => void 0);
			exportAudioCtxRef.current = null;
		}
		if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
		else {
			setExporting(false);
			setExportProgress(0);
		}
		showNotice("Promo video export cancelled.");
	}, [showNotice]);
	const startMediaRecorderExport = (0, import_react.useCallback)((canvas, durationSnapshot, captureFps, targetBitrate, mixedAudio) => {
		if (typeof canvas.captureStream !== "function" || typeof MediaRecorder === "undefined") {
			setExporting(false);
			const msg = "Direct video recording is not supported in this browser/WebView. Open in Chrome or use Save PNG Cover.";
			setExportError(msg);
			showNotice(msg);
			return;
		}
		setExportStageLabel("Recording");
		const candidates = getSupportedRecorderMimeCandidates();
		let canvasStream;
		try {
			canvasStream = canvas.captureStream(captureFps);
		} catch {
			setExporting(false);
			const msg = "Could not capture canvas video stream on this device. Try Save PNG Cover or Screen Record.";
			setExportError(msg);
			showNotice(msg);
			return;
		}
		let combinedStream = canvasStream;
		let audioCtxForExport = null;
		let audioSrcForExport = null;
		if (mixedAudio) try {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (AudioCtx) {
				audioCtxForExport = new AudioCtx();
				const dest = audioCtxForExport.createMediaStreamDestination();
				audioSrcForExport = audioCtxForExport.createBufferSource();
				audioSrcForExport.buffer = mixedAudio;
				audioSrcForExport.connect(dest);
				combinedStream = new MediaStream([...canvasStream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
				exportAudioCtxRef.current = audioCtxForExport;
				exportAudioSrcRef.current = audioSrcForExport;
			}
		} catch {
			audioCtxForExport = null;
			audioSrcForExport = null;
			combinedStream = canvasStream;
		}
		const cleanupStreams = () => {
			combinedStream.getTracks().forEach((tr) => tr.stop());
			canvasStream.getTracks().forEach((tr) => tr.stop());
			if (audioSrcForExport) {
				try {
					audioSrcForExport.stop();
					audioSrcForExport.disconnect();
				} catch {}
				audioSrcForExport = null;
			}
			exportAudioSrcRef.current = null;
			if (audioCtxForExport) {
				audioCtxForExport.close().catch(() => void 0);
				audioCtxForExport = null;
			}
			exportAudioCtxRef.current = null;
		};
		let recorder = null;
		let chosenMime = "";
		for (const candidate of candidates) try {
			recorder = candidate.mimeType ? new MediaRecorder(combinedStream, {
				mimeType: candidate.mimeType,
				videoBitsPerSecond: targetBitrate
			}) : new MediaRecorder(combinedStream);
			chosenMime = recorder.mimeType || candidate.mimeType;
			break;
		} catch {
			if (candidate.mimeType) try {
				recorder = new MediaRecorder(combinedStream, { mimeType: candidate.mimeType });
				chosenMime = recorder.mimeType || candidate.mimeType;
				break;
			} catch {}
		}
		if (!recorder) {
			cleanupStreams();
			setExporting(false);
			const msg = "Video encoder could not initialize on this device. Try 720p quality or Fullscreen + Screen Record.";
			setExportError(msg);
			showNotice(msg);
			return;
		}
		const activeRecorder = recorder;
		const chunks = [];
		recorderRef.current = activeRecorder;
		activeRecorder.ondataavailable = (e) => {
			if (e.data && e.data.size > 0) chunks.push(e.data);
		};
		activeRecorder.onerror = () => {
			if (stopTimeoutRef.current !== null) {
				window.clearTimeout(stopTimeoutRef.current);
				stopTimeoutRef.current = null;
			}
			cleanupStreams();
			recorderRef.current = null;
			if (!mountedRef.current) return;
			setExporting(false);
			setExportProgress(0);
			const msg = "Video encoding failed on this device. Try 720p quality, Chrome browser, or Fullscreen + Screen Record.";
			setExportError(msg);
			showNotice(msg);
		};
		activeRecorder.onstop = () => {
			if (stopTimeoutRef.current !== null) {
				window.clearTimeout(stopTimeoutRef.current);
				stopTimeoutRef.current = null;
			}
			cleanupStreams();
			recorderRef.current = null;
			if (!mountedRef.current) return;
			setExporting(false);
			if (exportCancelledRef.current) {
				setExportProgress(0);
				return;
			}
			setExportProgress(100);
			if (chunks.length === 0) {
				const msg = "No video frames were captured in this browser/WebView. Try Quick Reel (15s) or Chrome.";
				setExportError(msg);
				showNotice(msg);
				return;
			}
			const actualMime = activeRecorder.mimeType || chosenMime || "video/webm";
			const actualExt = actualMime.toLowerCase().includes("mp4") ? "mp4" : "webm";
			const blob = new Blob(chunks, { type: actualMime });
			const asset = {
				kind: "video",
				url: URL.createObjectURL(blob),
				blob,
				filename: `${exportFileStem}.${actualExt}`,
				mimeType: actualMime,
				sizeLabel: formatBytesLabel(blob.size)
			};
			setReadyExportAsset(asset);
			deliverExportBlob(asset, true);
		};
		timeRef.current = 0;
		setCurrentTimeSec(0);
		renderFrame(0);
		let audioStartCtxTime = null;
		try {
			activeRecorder.start(250);
			if (audioSrcForExport && audioCtxForExport) {
				audioCtxForExport.resume().catch(() => void 0);
				audioStartCtxTime = audioCtxForExport.currentTime;
				audioSrcForExport.start(0);
			}
		} catch {
			cleanupStreams();
			recorderRef.current = null;
			setExporting(false);
			const msg = "Could not start video recording in this browser.";
			setExportError(msg);
			showNotice(msg);
			return;
		}
		const videoTrack = canvasStream.getVideoTracks()[0];
		const startWall = performance.now();
		const pump = (now) => {
			if (!mountedRef.current || exportCancelledRef.current) return;
			const elapsedSec = audioCtxForExport && audioStartCtxTime !== null && audioCtxForExport.state === "running" ? Math.max(0, audioCtxForExport.currentTime - audioStartCtxTime) : (now - startWall) / 1e3;
			const clamped = Math.min(durationSnapshot, elapsedSec);
			timeRef.current = clamped;
			setCurrentTimeSec(clamped);
			setExportProgress(Math.round(clamped / durationSnapshot * 100));
			renderFrame(clamped);
			videoTrack?.requestFrame?.();
			if (elapsedSec < durationSnapshot) rafRef.current = requestAnimationFrame(pump);
			else if (activeRecorder.state === "recording") {
				try {
					activeRecorder.requestData();
				} catch {}
				stopTimeoutRef.current = window.setTimeout(() => {
					stopTimeoutRef.current = null;
					if (activeRecorder.state !== "inactive") activeRecorder.stop();
				}, 60);
			}
		};
		rafRef.current = requestAnimationFrame(pump);
	}, [
		deliverExportBlob,
		exportFileStem,
		renderFrame,
		setReadyExportAsset,
		showNotice
	]);
	const handleExportVideo = (0, import_react.useCallback)(async () => {
		setExportError(null);
		const canvas = canvasRef.current;
		if (!canvas) return;
		triggerHaptic("tap");
		stopPreviewAudio();
		exportCancelledRef.current = false;
		setPlaying(false);
		setExporting(true);
		setExportProgress(0);
		const durationSnapshot = totalDurationSec;
		const captureFps = exportQuality === "720p" ? 24 : 30;
		const targetBitrate = exportQuality === "720p" ? 14e5 : 28e5;
		timeRef.current = 0;
		setCurrentTimeSec(0);
		renderFrame(0);
		let mixedAudio = null;
		if (hasActiveAudio) {
			setExportStageLabel("Mixing Audio");
			try {
				mixedAudio = await mixPromoAudioToBuffer({
					durationSec: durationSnapshot,
					musicPreset,
					customMusicBuffer,
					musicVolume,
					narrationBuffer,
					scheduledNarrationClips,
					narrationVolume,
					autoDuck,
					sfxEvents: promoSfxEvents,
					sfxVolume: uiSfxEnabled ? .52 : 0,
					sampleRate: 48e3
				});
			} catch {
				mixedAudio = null;
			}
		}
		if (!mountedRef.current || exportCancelledRef.current) {
			setExporting(false);
			setExportProgress(0);
			return;
		}
		setExportStageLabel("Encoding MP4");
		const avcConfig = await findSupportedAvcConfig(canvas.width, canvas.height, captureFps, targetBitrate);
		const webCodecsAudioCfg = mixedAudio ? await findSupportedWebCodecsAudio(mixedAudio.sampleRate, Math.min(2, Math.max(1, mixedAudio.numberOfChannels))) : null;
		if (!mountedRef.current || exportCancelledRef.current) {
			setExporting(false);
			setExportProgress(0);
			return;
		}
		if (avcConfig && (!mixedAudio || webCodecsAudioCfg)) {
			let encoder = null;
			let encoderError = null;
			let encodedChunkCount = 0;
			try {
				const muxer = new Muxer({
					target: new ArrayBufferTarget(),
					video: {
						codec: "avc",
						width: avcConfig.width,
						height: avcConfig.height,
						frameRate: captureFps
					},
					...mixedAudio && webCodecsAudioCfg ? { audio: {
						codec: webCodecsAudioCfg.muxerCodec,
						numberOfChannels: Math.min(2, Math.max(1, mixedAudio.numberOfChannels)),
						sampleRate: mixedAudio.sampleRate
					} } : {},
					fastStart: "in-memory",
					firstTimestampBehavior: "offset"
				});
				encoder = new VideoEncoder({
					output: (chunk, meta) => {
						encodedChunkCount += 1;
						muxer.addVideoChunk(chunk, meta);
					},
					error: (err) => {
						encoderError = err instanceof Error ? err : new Error(String(err));
					}
				});
				activeEncoderRef.current = encoder;
				encoder.configure(avcConfig);
				const totalFrames = Math.max(1, Math.round(durationSnapshot * captureFps));
				const frameDurationUs = Math.round(1e6 / captureFps);
				const keyframeInterval = captureFps * 2;
				let lastUiYield = performance.now();
				const videoProgressCap = mixedAudio ? 90 : 98;
				for (let frameIdx = 0; frameIdx < totalFrames; frameIdx += 1) {
					if (!mountedRef.current || exportCancelledRef.current || encoderError) break;
					while (encoder.encodeQueueSize >= 6) {
						if (!mountedRef.current || exportCancelledRef.current || encoderError) break;
						await new Promise((r) => window.setTimeout(r, 8));
					}
					if (!mountedRef.current || exportCancelledRef.current || encoderError) break;
					const tSec = Math.min(durationSnapshot, frameIdx / captureFps);
					renderFrame(tSec);
					const frame = new VideoFrame(canvas, {
						timestamp: Math.round(frameIdx * frameDurationUs),
						duration: frameDurationUs
					});
					try {
						encoder.encode(frame, { keyFrame: frameIdx % keyframeInterval === 0 });
					} finally {
						frame.close();
					}
					if (frameIdx % 4 === 0 || frameIdx === totalFrames - 1 || performance.now() - lastUiYield > 28) {
						timeRef.current = tSec;
						setCurrentTimeSec(tSec);
						setExportProgress(Math.min(videoProgressCap, Math.round((frameIdx + 1) / totalFrames * videoProgressCap)));
						await new Promise((r) => window.setTimeout(r, 0));
						lastUiYield = performance.now();
					}
				}
				if (!mountedRef.current || exportCancelledRef.current) {
					try {
						if (encoder.state !== "closed") encoder.close();
					} catch {}
					activeEncoderRef.current = null;
					if (mountedRef.current) {
						setExporting(false);
						setExportProgress(0);
					}
					return;
				}
				await encoder.flush();
				try {
					if (encoder.state !== "closed") encoder.close();
				} catch {}
				activeEncoderRef.current = null;
				if (encoderError || encodedChunkCount === 0) throw encoderError ?? /* @__PURE__ */ new Error("No video chunks encoded.");
				if (mixedAudio && webCodecsAudioCfg) {
					setExportProgress(94);
					await encodeAudioBufferToMuxer(mixedAudio, webCodecsAudioCfg, (chunk, meta) => {
						muxer.addAudioChunk(chunk, meta);
					});
				}
				if (!mountedRef.current || exportCancelledRef.current) {
					if (mountedRef.current) {
						setExporting(false);
						setExportProgress(0);
					}
					return;
				}
				muxer.finalize();
				const blob = new Blob([muxer.target.buffer], { type: "video/mp4" });
				if (blob.size <= 0) throw new Error("Generated MP4 file was empty.");
				const asset = {
					kind: "video",
					url: URL.createObjectURL(blob),
					blob,
					filename: `${exportFileStem}.mp4`,
					mimeType: "video/mp4",
					sizeLabel: formatBytesLabel(blob.size)
				};
				setExportProgress(100);
				setExporting(false);
				setReadyExportAsset(asset);
				await deliverExportBlob(asset, true);
				return;
			} catch {
				if (encoder) try {
					if (encoder.state !== "closed") encoder.close();
				} catch {}
				activeEncoderRef.current = null;
				if (!mountedRef.current || exportCancelledRef.current) {
					if (mountedRef.current) {
						setExporting(false);
						setExportProgress(0);
					}
					return;
				}
			}
		}
		startMediaRecorderExport(canvas, durationSnapshot, captureFps, targetBitrate, mixedAudio);
	}, [
		autoDuck,
		customMusicBuffer,
		deliverExportBlob,
		exportFileStem,
		exportQuality,
		hasActiveAudio,
		musicPreset,
		musicVolume,
		narrationBuffer,
		narrationVolume,
		promoSfxEvents,
		renderFrame,
		scheduledNarrationClips,
		setReadyExportAsset,
		startMediaRecorderExport,
		stopPreviewAudio,
		totalDurationSec,
		uiSfxEnabled
	]);
	(0, import_react.useEffect)(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			exportCancelledRef.current = true;
			if (rafRef.current !== null) {
				cancelAnimationFrame(rafRef.current);
				rafRef.current = null;
			}
			if (stopTimeoutRef.current !== null) {
				window.clearTimeout(stopTimeoutRef.current);
				stopTimeoutRef.current = null;
			}
			if (activeEncoderRef.current) {
				try {
					if (activeEncoderRef.current.state !== "closed") activeEncoderRef.current.close();
				} catch {}
				activeEncoderRef.current = null;
			}
			if (previewAudioSrcRef.current) {
				try {
					previewAudioSrcRef.current.stop();
					previewAudioSrcRef.current.disconnect();
				} catch {}
				previewAudioSrcRef.current = null;
			}
			if (previewAudioCtxRef.current) {
				previewAudioCtxRef.current.close().catch(() => void 0);
				previewAudioCtxRef.current = null;
			}
			if (exportAudioSrcRef.current) {
				try {
					exportAudioSrcRef.current.stop();
					exportAudioSrcRef.current.disconnect();
				} catch {}
				exportAudioSrcRef.current = null;
			}
			if (exportAudioCtxRef.current) {
				exportAudioCtxRef.current.close().catch(() => void 0);
				exportAudioCtxRef.current = null;
			}
			if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
			if (readyExportUrlRef.current) {
				URL.revokeObjectURL(readyExportUrlRef.current);
				readyExportUrlRef.current = null;
			}
		};
	}, []);
	const currentSceneIdx = (0, import_react.useMemo)(() => getActiveSceneProgress(currentTimeSec, activeScenes, totalDurationSec).sceneIndex, [
		activeScenes,
		currentTimeSec,
		totalDurationSec
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: isFullscreen ? "fixed inset-0 z-50 bg-[#0B0D12] p-4 sm:p-6 flex flex-col items-center justify-center gap-4" : "lg:col-span-7 lg:sticky lg:top-4 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-[#08246B] dark:text-white",
									children: aspectCfg.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-1.5",
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums",
									children: [
										aspectCfg.width,
										"×",
										aspectCfg.height
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-1.5 hidden sm:inline",
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: aspectCfg.platformHint
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerHaptic("tap");
								setIsFullscreen((v) => !v);
							},
							"aria-label": isFullscreen ? "Exit fullscreen preview" : "Open fullscreen preview",
							className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 transition-colors",
							children: [isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 14 }), isFullscreen ? "Exit Fullscreen" : "Fullscreen"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full flex justify-center items-center rounded-xl bg-[#0B0D12] p-3 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full flex items-center justify-center",
							style: { height: isFullscreen ? "72vh" : aspect === "16:9" ? "340px" : aspect === "1:1" ? "430px" : aspect === "19.5:9" ? "560px" : "520px" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: canvasRef,
								className: "rounded-lg shadow-lg max-w-full max-h-full block",
								style: {
									aspectRatio: `${aspectCfg.width} / ${aspectCfg.height}`,
									width: "auto",
									height: "auto",
									objectFit: "contain"
								}
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-2xl mx-auto space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											ensurePreviewAudioUnlocked();
											setPlaying((p) => !p);
										},
										className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
										children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 }), playing ? "Pause" : "Play"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											ensurePreviewAudioUnlocked();
											handleSeek(0);
											setPlaying(true);
										},
										className: "min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 }), "Restart"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [hasActiveAudio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											ensurePreviewAudioUnlocked();
											setPreviewMuted((m) => !m);
										},
										"aria-label": previewMuted ? "Unmute preview audio" : "Mute preview audio",
										className: "min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1 transition-colors",
										children: [previewMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
											size: 14,
											className: "text-[#4B5563]"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
											size: 14,
											className: "text-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: previewMuted ? "Muted" : "Audio On"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											currentTimeSec.toFixed(1),
											"s / ",
											totalDurationSec.toFixed(1),
											"s"
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								"aria-label": "Promo timeline scrubber",
								min: 0,
								max: Math.max(.1, totalDurationSec - .05),
								step: .05,
								disabled: exporting,
								value: Math.min(currentTimeSec, totalDurationSec),
								onChange: (e) => {
									setPlaying(false);
									handleSeek(Number(e.target.value));
								},
								className: "w-full accent-[#FF6A00] cursor-pointer"
							}),
							(() => {
								const currentScene = activeScenes[currentSceneIdx] ?? activeScenes[0];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-expanded": scenesDrawerOpen,
										onClick: () => {
											triggerHaptic("tap");
											setScenesDrawerOpen((v) => !v);
										},
										className: "w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-mono tabular-nums font-bold shrink-0",
												children: currentScene?.indexLabel ?? "01"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
												children: currentScene?.shortTitle ?? "Scene"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [
													currentSceneIdx + 1,
													"/",
													activeScenes.length,
													" · ",
													(currentScene?.durationSec ?? 0).toFixed(1),
													"s"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												size: 14,
												className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${scenesDrawerOpen ? "rotate-180" : ""}`
											})]
										})]
									}), scenesDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-1.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-2 sm:grid-cols-4 gap-1",
										children: activeScenes.map((sc, idx) => {
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: exporting,
												onClick: () => {
													triggerHaptic("tap");
													ensurePreviewAudioUnlocked();
													handleSeek(sc.startSec);
												},
												className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-between gap-1 text-left transition-colors ${currentSceneIdx === idx ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "leading-snug break-words",
													children: [
														sc.indexLabel,
														". ",
														sc.shortTitle
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[9.5px] font-mono tabular-nums opacity-80 shrink-0",
													children: [sc.durationSec.toFixed(1), "s"]
												})]
											}, sc.id);
										})
									})]
								});
							})()
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-5 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-[#08246B] dark:text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, {
									size: 16,
									className: "text-[#FF6A00]"
								}), "Promo Studio"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [
									activeScenes.length,
									" scenes · ",
									totalDurationSec.toFixed(1),
									"s"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "Promo Studio sections",
							className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: [
								{
									id: "story",
									label: "Story",
									icon: BookOpen
								},
								{
									id: "visuals",
									label: "Visuals",
									icon: Palette
								},
								{
									id: "audio",
									label: "Audio",
									icon: Music
								},
								{
									id: "export",
									label: "Export",
									icon: Download
								}
							].map((tab) => {
								const Icon = tab.icon;
								const isSelected = studioTab === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": isSelected,
									onClick: () => {
										triggerHaptic("tap");
										setStudioTab(tab.id);
									},
									className: `min-h-[38px] px-1.5 py-1.5 rounded-lg text-[11.5px] font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${isSelected ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 13,
										className: "shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
								}, tab.id);
							})
						})]
					}),
					studioTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Video Mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: [
										{
											id: "story",
											label: "Stories (5)"
										},
										{
											id: "features",
											label: `Tour (${FEATURE_CATALOG.length})`
										},
										{
											id: "shotcraft",
											label: `ShotCraft (${PROMO_SHOTCRAFT_PACKS.length})`
										},
										{
											id: "explainer",
											label: `Explainers (${PROMO_EXPLAINER_PACKS.length})`
										}
									].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => handleSelectContentType(tab.id),
										className: `min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${contentType === tab.id ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: tab.label
									}, tab.id))
								})]
							}),
							contentType === "story" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Scenario"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												activeScenes.length,
												" Acts · ",
												totalDurationSec.toFixed(1),
												"s"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										fullWidth: true,
										variant: "inset",
										icon: BookOpen,
										disabled: exporting,
										ariaLabel: "Choose storytelling video scenario",
										value: selectedStoryId,
										onChange: (val) => handleSelectStory(val),
										options: PROMO_STORIES.map((story) => ({
											value: story.id,
											label: story.title,
											sublabel: story.tagline
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
										children: activeStory.tagline
									})
								]
							}) : contentType === "shotcraft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "ShotCraft Promo Campaign"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												activeShotCraftPack.scenes.length,
												" Shots · ",
												totalDurationSec.toFixed(1),
												"s"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										fullWidth: true,
										variant: "inset",
										icon: Film,
										disabled: exporting,
										ariaLabel: "Choose ShotCraft promotional campaign",
										value: selectedShotCraftPackId,
										onChange: (val) => handleSelectShotCraftPack(val),
										options: PROMO_SHOTCRAFT_PACKS.map((pack) => ({
											value: pack.id,
											label: pack.title,
											sublabel: pack.tagline
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
										children: [activeShotCraftPack.tagline, " — tap any shot below to jump & preview its motion recipe:"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 gap-1.5",
										children: activeShotCraftPack.scenes.map((shot, idx) => {
											const sceneTiming = activeScenes[idx];
											const isCurrent = sceneTiming && currentTimeSec >= sceneTiming.startSec && currentTimeSec < sceneTiming.endSec;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: exporting,
												onClick: () => {
													if (!sceneTiming) return;
													triggerHaptic("tap");
													const jumpTo = sceneTiming.startSec + .05;
													timeRef.current = jumpTo;
													setCurrentTimeSec(jumpTo);
													renderFrame(jumpTo);
												},
												className: `w-full text-left px-2.5 py-2 rounded-lg border transition-colors ${isCurrent ? "border-[#FF6A00] bg-[#FF6A00]/10 dark:bg-[#FF6A00]/15" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#08246B]/40"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-semibold text-[#08246B] dark:text-white",
														children: [
															String(idx + 1).padStart(2, "0"),
															". ",
															shot.shortTitle
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-mono text-[#FF6A00]",
														children: shot.recipeName
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
													children: shot.summary
												})]
											}, shot.id);
										})
									})
								]
							}) : contentType === "explainer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Motion-Graphics Explainer"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												activeExplainerPack.scenes.length,
												" Scenes · ",
												totalDurationSec.toFixed(1),
												"s"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										fullWidth: true,
										variant: "inset",
										icon: Film,
										disabled: exporting,
										ariaLabel: "Choose Motion-Graphics explainer style",
										value: selectedExplainerPackId,
										onChange: (val) => handleSelectExplainerPack(val),
										options: PROMO_EXPLAINER_PACKS.map((pack) => ({
											value: pack.id,
											label: pack.title,
											sublabel: pack.tagline
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
										children: [activeExplainerPack.tagline, " — tap any scene below to jump & preview:"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 gap-1.5",
										children: activeExplainerPack.scenes.map((shot, idx) => {
											const sceneTiming = activeScenes[idx];
											const isCurrent = sceneTiming && currentTimeSec >= sceneTiming.startSec && currentTimeSec < sceneTiming.endSec;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: exporting,
												onClick: () => {
													if (!sceneTiming) return;
													triggerHaptic("tap");
													const jumpTo = sceneTiming.startSec + .05;
													timeRef.current = jumpTo;
													setCurrentTimeSec(jumpTo);
													renderFrame(jumpTo);
												},
												className: `w-full text-left px-2.5 py-2 rounded-lg border transition-colors ${isCurrent ? "border-[#FF6A00] bg-[#FF6A00]/10 dark:bg-[#FF6A00]/15" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#08246B]/40"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-semibold text-[#08246B] dark:text-white",
														children: [
															String(idx + 1).padStart(2, "0"),
															". ",
															shot.shortTitle
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-mono text-[#FF6A00]",
														children: shot.styleTag
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
													children: shot.summary
												})]
											}, shot.id);
										})
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": featureChecklistOpen,
									onClick: () => {
										triggerHaptic("tap");
										setFeatureChecklistOpen((v) => !v);
									},
									className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Scenes & Presets"
										}), !featureChecklistOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
											children: [
												activeScenes.length,
												"/",
												FEATURE_CATALOG.length,
												" selected · ",
												totalDurationSec.toFixed(0),
												"s total"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: featureChecklistOpen ? "Hide" : "Pick" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 14,
											className: `transition-transform ${featureChecklistOpen ? "rotate-180" : ""}`
										})]
									})]
								}), featureChecklistOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1.5",
										children: PROMO_PRESETS.map((preset) => {
											const isMatch = preset.features.length === selectedFeatures.length && preset.features.every((id) => selectedFeatures.includes(id));
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: exporting,
												onClick: () => applyPreset(preset.features),
												className: `min-h-[34px] px-1.5 py-1 rounded-lg text-[10.5px] font-semibold leading-tight text-center break-words transition-colors ${isMatch ? "bg-[#08246B] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
												children: preset.label
											}, preset.id);
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5",
										children: FEATURE_CATALOG.map((feat) => {
											const checked = selectedFeatures.includes(feat.id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-pressed": checked,
												disabled: exporting,
												onClick: () => toggleFeature(feat.id),
												className: `min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-between gap-1.5 text-left transition-colors border ${checked ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00]/50 text-[#08246B] dark:text-white" : "bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] opacity-75 hover:opacity-100"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "leading-snug break-words",
													children: feat.shortTitle
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `w-4 h-4 rounded flex items-center justify-center shrink-0 ${checked ? "bg-[#FF6A00] text-white" : "bg-[#DDE4EA] dark:bg-[var(--dark-border)] text-transparent"}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														size: 11,
														strokeWidth: 3
													})
												})]
											}, feat.id);
										})
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-expanded": copyDrawerOpen,
										onClick: () => {
											triggerHaptic("tap");
											setCopyDrawerOpen((v) => !v);
										},
										className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Hook, CTA & Channel"
											}), !copyDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
												children: [
													headline || "Opening hook",
													" · ",
													socialHandle || "@handle"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copyDrawerOpen ? "Hide" : "Edit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												size: 14,
												className: `transition-transform ${copyDrawerOpen ? "rotate-180" : ""}`
											})]
										})]
									}), copyDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "promo-headline",
												className: "block text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Opening Hook Headline"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "promo-headline",
												type: "text",
												maxLength: 80,
												disabled: exporting,
												value: headline,
												onChange: (e) => setHeadline(e.target.value),
												className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "promo-cta",
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "CTA Button Text"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "promo-cta",
													type: "text",
													maxLength: 48,
													disabled: exporting,
													value: ctaText,
													onChange: (e) => setCtaText(e.target.value),
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "promo-handle",
													className: "block text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Channel Handle"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "promo-handle",
													type: "text",
													maxLength: 48,
													disabled: exporting,
													value: socialHandle,
													onChange: (e) => setSocialHandle(e.target.value),
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
												})]
											})]
										})]
									})]
								})
							})
						]
					}),
					studioTab === "visuals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Aspect Ratio & Quality"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												aspectCfg.width,
												"×",
												aspectCfg.height
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [
											"19.5:9",
											"9:16",
											"1:1",
											"16:9"
										].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: exporting,
											onClick: () => {
												triggerHaptic("tap");
												setAspect(k);
											},
											className: `min-h-[36px] px-1.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${aspect === k ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: ASPECT_CONFIG[k].shortLabel
										}, k))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [{
											key: "720p",
											label: "720p Fast (Mobile)"
										}, {
											key: "1080p",
											label: "1080p Full HD"
										}].map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: exporting,
											onClick: () => {
												triggerHaptic("tap");
												setExportQuality(q.key);
											},
											className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${exportQuality === q.key ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: q.label
										}, q.key))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: ["Best for: ", aspectCfg.platformHint]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Color Theme"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: [
										"navy",
										"obsidian",
										"bright"
									].map((pk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											setPaletteKey(pk);
										},
										className: `min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${paletteKey === pk ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: PALETTES[pk].label
									}, pk))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Burned-In Captions"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: captionMode === "off" ? "Off by default" : "Synced to scenes"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: [
										{
											id: "off",
											label: "Off"
										},
										{
											id: "en",
											label: "English"
										},
										{
											id: "am",
											label: "አማርኛ"
										}
									].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											setCaptionMode(opt.id);
										},
										className: `min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${captionMode === opt.id ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: opt.label
									}, opt.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
												size: 13,
												className: "text-[#FF6A00]"
											}), "Scannable QR on End Card"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Shown on closing screen"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "switch",
										"aria-checked": showEndCardQr,
										disabled: exporting,
										onClick: () => {
											triggerHaptic("tap");
											setShowEndCardQr((v) => !v);
										},
										className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${showEndCardQr ? "bg-[#FF6A00]" : "bg-[#CBD5E1] dark:bg-[var(--dark-border)]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showEndCardQr ? "translate-x-6" : "translate-x-1"}` })
									})]
								}), showEndCardQr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "promo-qr-url",
												className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
												children: "Download / QR Link (https://)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: exporting,
												onClick: () => {
													const lastScene = activeScenes[activeScenes.length - 1];
													if (lastScene) {
														triggerHaptic("tap");
														setPlaying(false);
														handleSeek(lastScene.startSec + lastScene.durationSec * .72);
													}
												},
												className: "text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap",
												children: "Preview End Card"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "promo-qr-url",
											type: "url",
											maxLength: 240,
											disabled: exporting,
											value: ctaUrl,
											onChange: (e) => setCtaUrl(e.target.value),
											placeholder: "https://t.me/callanalyzer_eth",
											className: "w-full min-h-[38px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
										}),
										!safeQrUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#DC2626] dark:text-[#F28B82]",
											children: [
												"Enter a valid https:// link (for example, ",
												"https://t.me/callanalyzer_eth",
												") to render the QR code."
											]
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: studioTab === "audio" ? "block" : "hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoAudioPanel, {
							embedded: true,
							active: studioTab === "audio",
							uiSfxEnabled,
							onUiSfxEnabledChange: setUiSfxEnabled,
							disabled: exporting,
							selectedFeatureIds: activeSceneIds,
							scenes: activeScenes.map((sc) => ({
								id: sc.id,
								indexLabel: sc.indexLabel,
								shortTitle: sc.shortTitle
							})),
							onJumpToScene: (sceneId) => {
								const target = activeScenes.find((sc) => sc.id === sceneId);
								if (target) {
									setPlaying(false);
									handleSeek(target.startSec + .05);
								}
							},
							videoDurationSec: totalDurationSec,
							musicPreset,
							onMusicPresetChange: setMusicPreset,
							customMusicName,
							onCustomMusicLoaded: (buf, name) => {
								setCustomMusicBuffer(buf);
								setCustomMusicName(name);
							},
							onClearCustomMusic: () => {
								setCustomMusicBuffer(null);
								setCustomMusicName(null);
								if (musicPreset === "custom") setMusicPreset("none");
							},
							musicVolume,
							onMusicVolumeChange: setMusicVolume,
							autoDuck,
							onAutoDuckChange: setAutoDuck,
							syncVideoToVoice,
							onSyncVideoToVoiceChange: setSyncVideoToVoice,
							isSceneSyncedVoice,
							narrationBuffer,
							narrationLabel,
							onNarrationLoaded: (buf, label, _blob, sceneClips) => {
								ensurePreviewAudioUnlocked();
								pendingRestartOnMixRef.current = true;
								setNarrationBuffer(buf);
								setNarrationLabel(label);
								setSceneNarrationClips(sceneClips ?? null);
								setPreviewMuted(false);
								timeRef.current = 0;
								setCurrentTimeSec(0);
								setPlaying(false);
							},
							onClearNarration: () => {
								setNarrationBuffer(null);
								setNarrationLabel(null);
								setSceneNarrationClips(null);
							},
							narrationVolume,
							onNarrationVolumeChange: setNarrationVolume,
							onCaptionScriptsChange: setLiveCaptionScripts,
							onNotify: showNotice
						})
					}),
					studioTab === "export" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex flex-wrap items-center gap-x-2 gap-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#08246B] dark:text-white",
										children: contentType === "story" ? activeStory.title : contentType === "shotcraft" ? activeShotCraftPack.title : contentType === "explainer" ? activeExplainerPack.title : `Feature Tour (${activeScenes.length})`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono tabular-nums",
										children: [
											aspect,
											" ",
											exportQuality
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: captionMode === "off" ? "No Captions" : captionMode === "am" ? "CC አማርኛ" : "CC English" }),
									narrationBuffer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Voice ",
										narrationBuffer.duration.toFixed(0),
										"s"
									] })] }),
									uiSfxEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "UI SFX" })] }),
									showEndCardQr && qrMatrix && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "End QR" })] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: exporting,
											onClick: () => void handleExportVideo(),
											className: "flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-70 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 15 }), exporting ? `${exportStageLabel} (${exportProgress}%)` : `Export ${totalDurationSec.toFixed(0)}s Video (${aspect})`]
										}), exporting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleCancelExport,
											"aria-label": "Cancel video export",
											className: "min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 }), "Cancel"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											"MP4 export (",
											exportQuality === "720p" ? "720p · 24fps" : "1080p · 30fps",
											hasActiveAudio ? " · Mixed Audio" : "",
											"). Switch to Feature Tour → Quick Reel (15s) for ~2.5 MB."
										]
									}),
									exportError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs text-[#DC2626] dark:text-[#F28B82]",
										children: exportError
									}),
									readyExport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										ref: readyCardRef,
										className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-[#08246B] dark:text-white leading-snug break-all",
													children: readyExport.filename
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
													children: readyExport.sizeLabel
												})]
											}),
											readyExport.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												src: readyExport.url,
												controls: true,
												playsInline: true,
												loop: true,
												className: "w-full max-h-48 rounded-lg bg-black"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: readyExport.url,
												alt: "Exported promo poster preview",
												className: "w-full max-h-44 object-contain rounded-lg bg-[#0B0D12]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: readyExport.url,
													download: readyExport.filename,
													onClick: (e) => {
														if (isNativeCapacitor()) {
															e.preventDefault();
															deliverExportBlob(readyExport, false);
														}
													},
													className: "min-h-[40px] px-3 py-2 rounded-lg bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), readyExport.kind === "video" ? "Save Video" : "Save PNG"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => void handleShareReadyExport(),
													className: "min-h-[40px] px-3 py-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
														size: 14,
														className: "text-[#FF6A00]"
													}), "Share"]
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": coversDrawerOpen,
									onClick: () => {
										triggerHaptic("tap");
										setCoversDrawerOpen((v) => !v);
									},
									className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Cover Poster PNG"
										}), !coversDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
											children: "Hero cover & current frame"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: coversDrawerOpen ? "Hide" : "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 14,
											className: `transition-transform ${coversDrawerOpen ? "rotate-180" : ""}`
										})]
									})]
								}), coversDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => void handleDownloadPoster("hero"),
										className: "min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											size: 14,
											className: "text-[#FF6A00] shrink-0"
										}), "Hero Cover"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: exporting,
										onClick: () => void handleDownloadPoster("current"),
										className: "min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											size: 14,
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0"
										}), "Current Frame"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": socialCaptionDrawerOpen,
									onClick: () => {
										triggerHaptic("tap");
										setSocialCaptionDrawerOpen((v) => !v);
									},
									className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Social Caption & Hashtags"
										}), !socialCaptionDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
											children: [socialCaptionLang === "both" ? "AM+EN" : socialCaptionLang === "am" ? "አማርኛ" : "English", " ready to copy"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: socialCaptionDrawerOpen ? "Hide" : "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 14,
											className: `transition-transform ${socialCaptionDrawerOpen ? "rotate-180" : ""}`
										})]
									})]
								}), socialCaptionDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: [
												{
													id: "both",
													label: "AM+EN"
												},
												{
													id: "am",
													label: "አማርኛ"
												},
												{
													id: "en",
													label: "EN"
												}
											].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setSocialCaptionLang(opt.id);
												},
												className: `min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${socialCaptionLang === opt.id ? "bg-[#08246B] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
												children: opt.label
											}, opt.id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											readOnly: true,
											"aria-label": "Ready-to-post social media caption and hashtags",
											rows: 5,
											value: socialPostCaption,
											className: "w-full p-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] leading-relaxed text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleCopySocialCaption(),
											className: "w-full min-h-[40px] px-3.5 py-2 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors",
											children: [copiedSocialCaption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 }), copiedSocialCaption ? "Copied Caption & Hashtags" : "Copy Caption & Hashtags"]
										})
									]
								})]
							})
						]
					}),
					studioTab !== "export" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: exporting,
							onClick: () => {
								triggerHaptic("tap");
								setStudioTab("export");
								handleExportVideo();
							},
							className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								size: 13,
								className: "text-[#FF6A00]"
							}), exporting ? `Exporting (${exportProgress}%)` : `Export ${totalDurationSec.toFixed(0)}s`]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								triggerHaptic("tap");
								setStudioTab({
									story: "visuals",
									visuals: "audio",
									audio: "export"
								}[studioTab]);
							},
							className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: studioTab === "story" ? "Next: Visuals" : studioTab === "visuals" ? "Next: Audio" : "Next: Export" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
						})]
					})
				]
			})]
		})
	});
}
// src/components/TelegramBotAdminCard.tsx
var CLOUD_RUN_CMD = "gcloud run deploy call-analyzer-eth --source . --region europe-west1 --allow-unauthenticated --set-env-vars \"APP_URL=https://YOUR_SERVICE_URL,TELEGRAM_ADMIN_CHAT_ID=YOUR_CHAT_ID\" --set-secrets \"TELEGRAM_BOT_TOKEN=TELEGRAM_BOT_TOKEN:latest\"";
function TelegramBotAdminCard({ onNotice }) {
	const [status, setStatus] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	const [copiedCmd, setCopiedCmd] = (0, import_react.useState)(false);
	const authedFetch = (0, import_react.useCallback)(async (path, init) => {
		const token = await auth.currentUser?.getIdToken();
		if (!token) throw new Error("Admin sign-in is required.");
		const res = await fetch(resolveApiUrl(path), {
			...init,
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
				...init?.headers ?? {}
			}
		});
		if (!(res.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) throw new Error("Backend server not connected. Open Promo Studio → Voice Server or deploy your Cloud Run backend URL.");
		const data = await res.json();
		if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : `Request failed (${res.status})`);
		return data;
	}, []);
	const refreshStatus = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const data = await authedFetch("/api/telegram/status");
			setStatus(data);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not check Telegram bot status.";
			onNotice?.(msg, "error");
		} finally {
			setLoading(false);
		}
	}, [authedFetch, onNotice]);
	(0, import_react.useEffect)(() => {
		refreshStatus();
	}, [refreshStatus]);
	const handleActivateWebhook = async () => {
		triggerHaptic("tap");
		setBusyAction("webhook");
		try {
			const data = await authedFetch("/api/telegram/webhook/setup", {
				method: "POST",
				body: JSON.stringify({})
			});
			onNotice?.(`Telegram webhook activated (${Number(data.commandsRegistered ?? 8)} commands synced).`, "success");
			await refreshStatus();
		} catch (err) {
			onNotice?.(err instanceof Error ? err.message : "Could not set up webhook.", "error");
		} finally {
			setBusyAction(null);
		}
	};
	const handleTogglePolling = async () => {
		triggerHaptic("tap");
		setBusyAction("polling");
		const enable = !status?.pollingActive;
		try {
			await authedFetch("/api/telegram/polling/toggle", {
				method: "POST",
				body: JSON.stringify({ enable })
			});
			onNotice?.(enable ? "Telegram bot live polling started." : "Telegram bot polling stopped.", "success");
			await refreshStatus();
		} catch (err) {
			onNotice?.(err instanceof Error ? err.message : "Could not toggle polling.", "error");
		} finally {
			setBusyAction(null);
		}
	};
	const handleCopyCloudRunCmd = async () => {
		triggerHaptic("tap");
		try {
			await navigator.clipboard.writeText(CLOUD_RUN_CMD);
			setCopiedCmd(true);
			onNotice?.("Cloud Run deploy command copied.", "success");
			window.setTimeout(() => setCopiedCmd(false), 2e3);
		} catch {
			onNotice?.("Could not copy command.", "error");
		}
	};
	const rawUsername = status?.bot?.username?.trim() ?? "";
	const botUsername = /^[a-zA-Z0-9_]{3,64}$/.test(rawUsername) ? rawUsername : null;
	const activeWebhookUrl = status?.webhook?.url?.trim() ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 17 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-[#08246B] dark:text-white leading-tight",
							children: "Telegram Support, Guide & Feedback Bot"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Bilingual setup guides, smart FAQ, live APK info & two-way user feedback forwarding"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading,
					onClick: () => void refreshStatus(),
					"aria-label": "Refresh Telegram bot status",
					className: "min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						size: 13,
						className: loading ? "animate-spin" : ""
					})
				})]
			}),
			!status?.configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-[#FFF7ED] dark:bg-[#FF6A00]/10 border border-[#FED7AA] dark:border-[#FF6A00]/30 p-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold text-[#9A3412] dark:text-[#FDBA74]",
					children: [
						"Add ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "TELEGRAM_BOT_TOKEN"
						}),
						" in Settings → Secrets"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[#7C2D12] dark:text-[var(--dark-text-secondary)] leading-relaxed",
					children: "Keep your bot token strictly in server secrets (never in code). Once saved, refresh here to activate Webhook mode or start Live Polling for instant testing."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs font-bold text-[#08246B] dark:text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									size: 14,
									className: "text-[#10B981] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: botUsername ? `@${botUsername}` : status.bot?.firstName ?? "Bot connected" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
								children: status.pollingActive ? "Mode: Live Polling (Dev testing active)" : activeWebhookUrl ? `Mode: Webhook (${activeWebhookUrl})` : "Mode: Idle — activate Webhook or Live Polling below"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: status.adminForwardingConfigured ? "Admin feedback inbox: Connected (reply in Telegram to answer users)" : "Admin feedback inbox: Send /myid to your bot & add TELEGRAM_ADMIN_CHAT_ID in Secrets"
							}),
							status.webhook?.lastErrorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#EF4444]",
								children: ["Last webhook note: ", status.webhook.lastErrorMessage]
							})
						]
					}), botUsername && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `https://t.me/${botUsername}`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "min-h-[34px] px-3 rounded-lg bg-[#08246B] hover:bg-[#0B308F] text-[11px] font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Open @", botUsername] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 12 })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busyAction !== null || !status.recommendedWebhookUrl,
						onClick: () => void handleActivateWebhook(),
						className: "min-h-[36px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
						children: [busyAction === "webhook" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							size: 13,
							className: "animate-spin"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Webhook, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Activate Webhook" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busyAction !== null,
						onClick: () => void handleTogglePolling(),
						className: `min-h-[36px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 ${status.pollingActive ? "border-[#EF4444] bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#DC2626] dark:text-[#FCA5A5]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white"}`,
						children: [busyAction === "polling" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							size: 13,
							className: "animate-spin"
						}) : status.pollingActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status.pollingActive ? "Stop Polling" : "Start Live Polling" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
						children: "Google Cloud Run Deploy Command"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleCopyCloudRunCmd(),
						className: "min-h-[28px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedCmd ? "Copied" : "Copy" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "block text-[10px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-relaxed",
					children: CLOUD_RUN_CMD
				})]
			})
		]
	});
}
// src/components/AdminTab.tsx
var PREVIEW_VARIANTS = [
	{
		version: "v1.0.3",
		label: "Main v1.0.4",
		tag: "Live Production",
		note: "Default layout seen by all Android APK & web users"
	},
	{
		version: "v1.0.5",
		label: "Unslop v1.0.5",
		tag: "Editorial UI",
		note: "Warm palette, refined typography & calmer card rhythm"
	},
	{
		version: "v1.0.6",
		label: "Simple v1.0.6",
		tag: "5-Tab Modern",
		note: "Streamlined Calls, People, Insights, Calendar & Settings"
	},
	{
		version: "v1.0.7",
		label: "Business v1.0.7",
		tag: "CRM & Lead SLA",
		note: "Work vs personal split, lead queue, callback SLA & deals"
	},
	{
		version: "v1.1.0",
		label: "Craft v1.1.0",
		tag: "Emil Design Eng",
		note: "Spring motion, tactile scale(0.97), smart dates, Vaul filter sheet & shortcuts"
	}
];
var BROADCAST_SAMPLES = [
	{
		id: "telegram-channel",
		chipLabel: "Telegram Channel",
		kind: "announcement",
		displayMode: "banner",
		audience: "all",
		title: "Join Our Official Telegram Channel",
		message: "Follow @callanalyzer_eth on Telegram for new APK releases, carrier tariff tips, and instant feature updates.",
		actionLabel: "Join Telegram",
		actionUrl: APP_TELEGRAM_URL
	},
	{
		id: "app-update-ticker",
		chipLabel: "APK Update Ticker",
		kind: "update",
		displayMode: "ticker",
		audience: "android",
		title: `Call Analyzer v${APP_VERSION_NAME} Update`,
		message: "Faster session startup, biometric auto-lock, 5 modern fonts, and streak cards are live — download the latest build on Telegram.",
		actionLabel: "Get APK on Telegram",
		actionUrl: APP_TELEGRAM_URL
	},
	{
		id: "security-tip",
		chipLabel: "Quick Tip Strip",
		kind: "tip",
		displayMode: "ribbon",
		audience: "all",
		title: "Keep Call History Private",
		message: "Turn on Fingerprint or 4-digit PIN lock with 5-minute auto-lock in Settings → Security.",
		actionLabel: "",
		actionUrl: ""
	}
];
var ADMIN_QUICK_REPLIES = [
	"Thanks for reaching out! Looking into this right now.",
	"Please make sure you are on the latest APK version and try again.",
	"Glad that worked! Let me know if you need anything else."
];
var MS_DAY = 864e5;
function startOfDay(date) {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}
function eatDateOffsetFromToday(daysAgo, now) {
	return toEatDateString(now.getTime() - daysAgo * MS_DAY);
}
function formatRelativeAgo(ms, nowMs) {
	const diff = Math.max(0, nowMs - ms);
	const mins = Math.floor(diff / 6e4);
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 24) return `${hrs}h ago`;
	const days = Math.floor(hrs / 24);
	if (days === 1) return "yesterday";
	if (days < 30) return `${days}d ago`;
	return `${Math.floor(days / 30)}mo ago`;
}
function formatActiveDuration(totalSeconds) {
	const sec = Math.max(0, Math.round(totalSeconds));
	if (sec < 60) return `${sec}s`;
	const mins = Math.floor(sec / 60);
	if (mins < 60) return `${mins}m`;
	const hrs = Math.floor(mins / 60);
	const remMins = mins % 60;
	return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}
var ONLINE_WINDOW_MS = 18e4;
function countDistinctActiveUidsInRange(records, startEatDate, endEatDateInclusive) {
	const uids = /* @__PURE__ */ new Set();
	for (const rec of records) if (rec.date >= startEatDate && rec.date <= endEatDateInclusive) uids.add(rec.uid);
	return uids.size;
}
function buildBuckets(users, dailyActive, granularity, now) {
	const buckets = [];
	if (granularity === "daily") {
		const todayStart = startOfDay(now);
		for (let i = 13; i >= 0; i -= 1) {
			const start = todayStart - i * MS_DAY;
			const end = start + MS_DAY;
			const d = new Date(start);
			const eatDate = eatDateOffsetFromToday(i, now);
			const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
			const activeUsers = countDistinctActiveUidsInRange(dailyActive, eatDate, eatDate);
			buckets.push({
				key: `d-${eatDate}`,
				label: d.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				}),
				subLabel: formatEthiopianShort(d, "english"),
				newUsers,
				activeUsers
			});
		}
		return buckets;
	}
	if (granularity === "weekly") {
		const todayStart = startOfDay(now);
		for (let i = 7; i >= 0; i -= 1) {
			const end = todayStart + MS_DAY - i * 7 * MS_DAY;
			const start = end - 7 * MS_DAY;
			const dStart = new Date(start);
			const dEnd = /* @__PURE__ */ new Date(end - MS_DAY);
			const endEat = eatDateOffsetFromToday(i * 7, now);
			const startEat = eatDateOffsetFromToday(i * 7 + 6, now);
			const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
			const activeUsers = countDistinctActiveUidsInRange(dailyActive, startEat, endEat);
			buckets.push({
				key: `w-${startEat}`,
				label: dStart.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				}),
				subLabel: `to ${dEnd.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				})}`,
				newUsers,
				activeUsers
			});
		}
		return buckets;
	}
	for (let i = 5; i >= 0; i -= 1) {
		const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
		const start = d.getTime();
		const end = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
		const monthPrefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
		const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
		const monthUids = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date.startsWith(monthPrefix)) monthUids.add(rec.uid);
		buckets.push({
			key: `m-${monthPrefix}`,
			label: d.toLocaleDateString("en-US", { month: "short" }),
			subLabel: String(d.getFullYear()),
			newUsers,
			activeUsers: monthUids.size
		});
	}
	return buckets;
}
function parseFirestoreReason(reason) {
	const raw = reason instanceof Error ? reason.message : String(reason || "");
	try {
		const parsed = JSON.parse(raw);
		if (parsed?.error) {
			const target = parsed.path ? ` (${parsed.operationType || "read"} ${parsed.path})` : "";
			return `${parsed.error}${target}`;
		}
	} catch {}
	return raw || "Unknown error";
}
function safeCsvCell(value) {
	const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
	if (/[",\n\r]/.test(neutralized)) return `"${neutralized.replace(/"/g, "\"\"")}"`;
	return neutralized;
}
function broadcastKindMeta(kind) {
	switch (kind) {
		case "update": return {
			label: "App Update",
			icon: null,
			flaticon: "fi-rr-rocket-lunch",
			tileClass: "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] border-[#FF6A00]/30",
			textClass: "text-[#FF6A00]"
		};
		case "tip": return {
			label: "Tip",
			icon: Lightbulb,
			flaticon: null,
			tileClass: "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30",
			textClass: "text-[#059669] dark:text-[#10B981]"
		};
		case "urgent": return {
			label: "Urgent",
			icon: TriangleAlert,
			flaticon: null,
			tileClass: "bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/35",
			textClass: "text-[#EF4444]"
		};
		default: return {
			label: "Announcement",
			icon: Megaphone,
			flaticon: null,
			tileClass: "bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] border-[#4FA3F7]/35",
			textClass: "text-[#2563EB] dark:text-[#4FA3F7]"
		};
	}
}
function AdminTab() {
	const { isAdmin, serverClockOffsetMs, profileName, fetchRegisteredUsers, subscribeRegisteredUsers, fetchDailyActiveRecords, subscribeDailyActiveRecords, fetchAllBroadcasts, createBroadcast, updateBroadcast, toggleBroadcastActive, deleteBroadcast, fetchLatestReleaseConfig, saveLatestReleaseConfig, calendarPrefs, pendingAdminChatThreadUid, setPendingAdminChatThreadUid, showNotice } = useCalls();
	const designVersion = useDesignVersion();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("stats");
	const [granularity, setGranularity] = (0, import_react.useState)("daily");
	const [logExpanded, setLogExpanded] = (0, import_react.useState)(false);
	const [showAllDailyLogRows, setShowAllDailyLogRows] = (0, import_react.useState)(false);
	const [previewLabExpanded, setPreviewLabExpanded] = (0, import_react.useState)(false);
	const [users, setUsers] = (0, import_react.useState)([]);
	const [dailyActive, setDailyActive] = (0, import_react.useState)([]);
	const [broadcasts, setBroadcasts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [periodFilter, setPeriodFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("active");
	const [supportThreads, setSupportThreads] = (0, import_react.useState)([]);
	const [selectedThreadUid, setSelectedThreadUid] = (0, import_react.useState)(null);
	const [threadMessages, setThreadMessages] = (0, import_react.useState)([]);
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const [sendingReply, setSendingReply] = (0, import_react.useState)(false);
	const [chatFilter, setChatFilter] = (0, import_react.useState)("all");
	const chatScrollRef = (0, import_react.useRef)(null);
	const [bcEditingId, setBcEditingId] = (0, import_react.useState)(null);
	const [bcEditingActive, setBcEditingActive] = (0, import_react.useState)(true);
	const [bcTitle, setBcTitle] = (0, import_react.useState)("");
	const [bcMessage, setBcMessage] = (0, import_react.useState)("");
	const [bcKind, setBcKind] = (0, import_react.useState)("update");
	const [bcDisplayMode, setBcDisplayMode] = (0, import_react.useState)("banner");
	const [bcAudience, setBcAudience] = (0, import_react.useState)("all");
	const [bcActionLabel, setBcActionLabel] = (0, import_react.useState)("");
	const [bcActionUrl, setBcActionUrl] = (0, import_react.useState)("");
	const [bcSubmitting, setBcSubmitting] = (0, import_react.useState)(false);
	const [bcError, setBcError] = (0, import_react.useState)(null);
	const [bcBusyId, setBcBusyId] = (0, import_react.useState)(null);
	const [bcConfirmDeleteId, setBcConfirmDeleteId] = (0, import_react.useState)(null);
	const bcComposerRef = (0, import_react.useRef)(null);
	const [relVersionName, setRelVersionName] = (0, import_react.useState)(APP_VERSION);
	const [relVersionCode, setRelVersionCode] = (0, import_react.useState)(String(19));
	const [relApkUrl, setRelApkUrl] = (0, import_react.useState)(APP_TELEGRAM_URL);
	const [relNotes, setRelNotes] = (0, import_react.useState)("");
	const [relMandatory, setRelMandatory] = (0, import_react.useState)(false);
	const [relUpdatedAt, setRelUpdatedAt] = (0, import_react.useState)(null);
	const [relUpdatedBy, setRelUpdatedBy] = (0, import_react.useState)(null);
	const [relLoadedFromCloud, setRelLoadedFromCloud] = (0, import_react.useState)(false);
	const [relSaving, setRelSaving] = (0, import_react.useState)(false);
	const [relError, setRelError] = (0, import_react.useState)(null);
	const [releaseManagerOpen, setReleaseManagerOpen] = (0, import_react.useState)(false);
	const [bcComposerOpen, setBcComposerOpen] = (0, import_react.useState)(false);
	const [bcListOpen, setBcListOpen] = (0, import_react.useState)(true);
	const loadAdminData = (0, import_react.useCallback)(async () => {
		if (!isAdmin) return;
		setLoading(true);
		setLoadError(null);
		try {
			const [usersRes, activeRes, broadcastsRes, releaseRes] = await Promise.allSettled([
				fetchRegisteredUsers(),
				fetchDailyActiveRecords(),
				fetchAllBroadcasts(),
				fetchLatestReleaseConfig()
			]);
			if (usersRes.status === "fulfilled") setUsers(usersRes.value);
			if (activeRes.status === "fulfilled") setDailyActive(activeRes.value);
			if (broadcastsRes.status === "fulfilled") setBroadcasts(broadcastsRes.value);
			if (releaseRes.status === "fulfilled" && releaseRes.value) {
				const cfg = releaseRes.value;
				setRelVersionName(cfg.versionName);
				setRelVersionCode(String(cfg.versionCode));
				setRelApkUrl(cfg.apkUrl);
				setRelNotes(cfg.notes ?? "");
				setRelMandatory(Boolean(cfg.mandatory));
				setRelUpdatedAt(cfg.updatedAtMs ?? null);
				setRelUpdatedBy(cfg.updatedBy ?? null);
				setRelLoadedFromCloud(true);
			}
			if (usersRes.status === "rejected" || activeRes.status === "rejected" || broadcastsRes.status === "rejected") {
				const parts = [];
				if (usersRes.status === "rejected") parts.push(`userRegistry: ${parseFirestoreReason(usersRes.reason)}`);
				if (activeRes.status === "rejected") parts.push(`dailyActive: ${parseFirestoreReason(activeRes.reason)}`);
				if (broadcastsRes.status === "rejected") parts.push(`broadcasts: ${parseFirestoreReason(broadcastsRes.reason)}`);
				const msg = `Could not load full admin data (${parts.join("; ")}).`;
				setLoadError(msg);
				showNotice("Some admin data failed to load.");
			}
		} catch (err) {
			const msg = `Could not load admin analytics: ${parseFirestoreReason(err)}`;
			setLoadError(msg);
			showNotice("Could not load admin analytics right now.");
		} finally {
			setLoading(false);
		}
	}, [
		fetchAllBroadcasts,
		fetchDailyActiveRecords,
		fetchLatestReleaseConfig,
		fetchRegisteredUsers,
		isAdmin,
		showNotice
	]);
	const handleSaveLatestRelease = async (e) => {
		e.preventDefault();
		setRelError(null);
		const trimmedName = relVersionName.trim();
		const parsedCode = Number.parseInt(relVersionCode.trim(), 10);
		const trimmedUrl = relApkUrl.trim();
		if (!trimmedName) {
			setRelError("Version name is required (e.g. 1.0.9).");
			return;
		}
		if (!Number.isInteger(parsedCode) || parsedCode < 1 || parsedCode > 1e5) {
			setRelError("Build code must be a whole number (e.g. 19).");
			return;
		}
		if (!/^https?:\/\//i.test(trimmedUrl)) {
			setRelError("Telegram / APK URL must start with https:// or http://.");
			return;
		}
		setRelSaving(true);
		try {
			const saved = await saveLatestReleaseConfig({
				versionName: trimmedName,
				versionCode: parsedCode,
				apkUrl: trimmedUrl,
				notes: relNotes.trim(),
				mandatory: relMandatory
			});
			setRelVersionName(saved.versionName);
			setRelVersionCode(String(saved.versionCode));
			setRelApkUrl(saved.apkUrl);
			setRelNotes(saved.notes ?? "");
			setRelMandatory(Boolean(saved.mandatory));
			setRelUpdatedAt(saved.updatedAtMs);
			setRelUpdatedBy(saved.updatedBy);
			setRelLoadedFromCloud(true);
			triggerHaptic("success");
			showNotice(`Latest release saved: v${saved.versionName} (Build ${saved.versionCode}).`);
		} catch (err) {
			setRelError(`Failed to save release config: ${parseFirestoreReason(err)}`);
		} finally {
			setRelSaving(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadAdminData();
	}, [loadAdminData]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const unsubUsers = subscribeRegisteredUsers((nextUsers) => {
			setUsers(nextUsers);
			setLiveNowMs(Date.now());
		}, (err) => {
			setLoadError(`Live user directory sync failed: ${parseFirestoreReason(err)}`);
		});
		const unsubDaily = subscribeDailyActiveRecords((nextDaily) => {
			setDailyActive(nextDaily);
			setLiveNowMs(Date.now());
		}, () => {});
		return () => {
			unsubUsers();
			unsubDaily();
		};
	}, [
		isAdmin,
		subscribeDailyActiveRecords,
		subscribeRegisteredUsers
	]);
	const [liveNowMs, setLiveNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		setLiveNowMs(Date.now());
		const id = window.setInterval(() => {
			setLiveNowMs(Date.now());
		}, 1e4);
		return () => window.clearInterval(id);
	}, [
		users,
		dailyActive,
		supportThreads
	]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const unsub = subscribeAdminSupportThreads((threads) => {
			setSupportThreads(threads);
		}, () => {});
		return () => unsub();
	}, [isAdmin]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin || !pendingAdminChatThreadUid) return;
		setActiveCategory("chat");
		setSelectedThreadUid(pendingAdminChatThreadUid);
		setPendingAdminChatThreadUid(null);
	}, [
		isAdmin,
		pendingAdminChatThreadUid,
		setPendingAdminChatThreadUid
	]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin || !selectedThreadUid) {
			setThreadMessages([]);
			return;
		}
		const unsub = subscribeSupportMessages(selectedThreadUid, { asAdmin: true }, (msgs) => {
			setThreadMessages(msgs);
		});
		return () => unsub();
	}, [isAdmin, selectedThreadUid]);
	const selectedThread = (0, import_react.useMemo)(() => supportThreads.find((t) => t.uid === selectedThreadUid) ?? null, [supportThreads, selectedThreadUid]);
	(0, import_react.useEffect)(() => {
		if (activeCategory === "chat" && selectedThread && selectedThread.unreadByAdmin) markThreadReadByAdmin(selectedThread.uid);
	}, [activeCategory, selectedThread]);
	(0, import_react.useEffect)(() => {
		if (activeCategory === "chat" && selectedThreadUid) chatScrollRef.current?.scrollTo({
			top: chatScrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [
		threadMessages,
		activeCategory,
		selectedThreadUid
	]);
	const unreadSupportCount = (0, import_react.useMemo)(() => supportThreads.filter((t) => t.unreadByAdmin).length, [supportThreads]);
	const activeBroadcastCount = (0, import_react.useMemo)(() => broadcasts.filter((b) => b.active).length, [broadcasts]);
	const adminCategories = (0, import_react.useMemo)(() => [
		{
			key: "stats",
			label: "Stats",
			description: "Active clients, retention health, growth trends, and admin preview lab",
			icon: ChartColumn
		},
		{
			key: "users",
			label: "Users",
			description: "Organized account directory with join timeline, activity status, and CSV export",
			icon: Users,
			count: users.length || void 0
		},
		{
			key: "chat",
			label: "Inbox",
			description: "Reply to user questions, bug reports, and feedback in real time",
			icon: MessageSquare,
			count: unreadSupportCount > 0 ? unreadSupportCount : void 0
		},
		{
			key: "broadcasts",
			label: "Broadcasts",
			description: "Publish in-app update notices, tips, and announcements to users",
			icon: Megaphone,
			count: activeBroadcastCount > 0 ? activeBroadcastCount : void 0
		},
		{
			key: "promo",
			label: "Promo",
			description: "Generate & export 9:16, 1:1, and 16:9 social promo animations",
			icon: Film
		},
		{
			key: "telegram",
			label: "Telegram",
			description: "Manage Telegram bot hosting, polling status, Cloud Run webhook, and admin test messages",
			icon: Send
		}
	], [
		users.length,
		unreadSupportCount,
		activeBroadcastCount
	]);
	const nowMs = liveNowMs + serverClockOffsetMs;
	const now = (0, import_react.useMemo)(() => new Date(nowMs), [nowMs]);
	const todayStart = (0, import_react.useMemo)(() => startOfDay(now), [now]);
	const yesterdayStart = todayStart - MS_DAY;
	const weekStart = (0, import_react.useMemo)(() => nowMs - 7 * MS_DAY, [nowMs]);
	const monthStart = (0, import_react.useMemo)(() => nowMs - 30 * MS_DAY, [nowMs]);
	const todayEat = (0, import_react.useMemo)(() => toEatDateString(nowMs), [nowMs]);
	const sevenDaysAgoEat = (0, import_react.useMemo)(() => eatDateOffsetFromToday(6, now), [now]);
	const thirtyDaysAgoEat = (0, import_react.useMemo)(() => eatDateOffsetFromToday(29, now), [now]);
	const latestDailyActiveByUid = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const rec of dailyActive) if (rec.openedAtMs > 0) {
			const prev = map.get(rec.uid) ?? 0;
			if (rec.openedAtMs > prev) map.set(rec.uid, rec.openedAtMs);
		}
		return map;
	}, [dailyActive]);
	const effectiveUsers = (0, import_react.useMemo)(() => users.map((u) => {
		const dailyMs = latestDailyActiveByUid.get(u.uid) ?? 0;
		return dailyMs > u.lastActiveAtMs ? {
			...u,
			lastActiveAtMs: dailyMs
		} : u;
	}), [users, latestDailyActiveByUid]);
	const activeTodayUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date === todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= todayStart || u.activeDateEat === todayEat) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		todayEat,
		todayStart
	]);
	const active7dUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date >= sevenDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= weekStart) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		sevenDaysAgoEat,
		todayEat,
		weekStart
	]);
	const active30dUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date >= thirtyDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= monthStart) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		monthStart,
		thirtyDaysAgoEat,
		todayEat
	]);
	const getUserActivityBucket = (0, import_react.useCallback)((u) => {
		if (activeTodayUids.has(u.uid) || u.lastActiveAtMs >= todayStart) return "today";
		if (active7dUids.has(u.uid) || u.lastActiveAtMs >= weekStart) return "7d";
		return "inactive";
	}, [
		activeTodayUids,
		active7dUids,
		todayStart,
		weekStart
	]);
	const summary = (0, import_react.useMemo)(() => {
		const total = effectiveUsers.length;
		const newDaily = effectiveUsers.filter((u) => u.registeredAtMs >= todayStart).length;
		const newWeekly = effectiveUsers.filter((u) => u.registeredAtMs >= weekStart).length;
		const newMonthly = effectiveUsers.filter((u) => u.registeredAtMs >= monthStart).length;
		const activeToday = activeTodayUids.size;
		const active7d = active7dUids.size;
		const active30d = active30dUids.size;
		return {
			total,
			newDaily,
			activeToday,
			newWeekly,
			active7d,
			newMonthly,
			active30d,
			stickinessPct: active30d > 0 ? Math.min(100, Math.round(activeToday / active30d * 100)) : 0,
			active7dRatePct: total > 0 ? Math.min(100, Math.round(active7d / total * 100)) : 0,
			dormant30d: effectiveUsers.filter((u) => !active30dUids.has(u.uid) && u.lastActiveAtMs < monthStart).length
		};
	}, [
		effectiveUsers,
		todayStart,
		weekStart,
		monthStart,
		activeTodayUids,
		active7dUids,
		active30dUids
	]);
	const statusCounts = (0, import_react.useMemo)(() => {
		let today = 0;
		let week = 0;
		let inactive = 0;
		for (const u of effectiveUsers) {
			const b = getUserActivityBucket(u);
			if (b === "today") today += 1;
			else if (b === "7d") week += 1;
			else inactive += 1;
		}
		return {
			all: effectiveUsers.length,
			today,
			week,
			inactive
		};
	}, [effectiveUsers, getUserActivityBucket]);
	const onlineNowCount = (0, import_react.useMemo)(() => effectiveUsers.filter((u) => nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS).length, [effectiveUsers, nowMs]);
	const buckets = (0, import_react.useMemo)(() => buildBuckets(effectiveUsers, dailyActive, granularity, now), [
		effectiveUsers,
		dailyActive,
		granularity,
		now
	]);
	const maxBucketVal = (0, import_react.useMemo)(() => Math.max(1, ...buckets.map((b) => Math.max(b.newUsers, b.activeUsers))), [buckets]);
	const latestBucket = buckets[buckets.length - 1] ?? null;
	const filteredUsers = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return [...effectiveUsers.filter((u) => {
			if (periodFilter === "today" && u.registeredAtMs < todayStart) return false;
			if (periodFilter === "7d" && u.registeredAtMs < weekStart) return false;
			if (periodFilter === "30d" && u.registeredAtMs < monthStart) return false;
			if (statusFilter !== "all" && getUserActivityBucket(u) !== statusFilter) return false;
			if (!q) return true;
			return u.displayName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
		})].sort((a, b) => {
			if (sortBy === "active") {
				const diff = b.lastActiveAtMs - a.lastActiveAtMs;
				if (diff !== 0) return diff;
				return b.registeredAtMs - a.registeredAtMs;
			}
			if (sortBy === "name") {
				const nameA = (a.displayName || a.email).toLowerCase();
				const nameB = (b.displayName || b.email).toLowerCase();
				return nameA.localeCompare(nameB);
			}
			return b.registeredAtMs - a.registeredAtMs;
		});
	}, [
		effectiveUsers,
		searchQuery,
		periodFilter,
		statusFilter,
		sortBy,
		todayStart,
		weekStart,
		monthStart,
		getUserActivityBucket
	]);
	const groupedUsers = (0, import_react.useMemo)(() => {
		if (sortBy === "name") return [{
			key: "flat",
			label: "Sorted A–Z",
			items: filteredUsers
		}];
		if (sortBy === "active") {
			const groups = [
				{
					key: "online",
					label: "Online Now",
					items: []
				},
				{
					key: "active-today",
					label: "Visited Earlier Today",
					items: []
				},
				{
					key: "active-yesterday",
					label: "Visited Yesterday",
					items: []
				},
				{
					key: "active-week",
					label: "Visited This Week (Last 7 Days)",
					items: []
				},
				{
					key: "active-month",
					label: "Visited This Month (Last 30 Days)",
					items: []
				},
				{
					key: "active-earlier",
					label: "Long Time Ago (30d+)",
					items: []
				}
			];
			for (const u of filteredUsers) if (nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS) groups[0].items.push(u);
			else if (u.lastActiveAtMs >= todayStart) groups[1].items.push(u);
			else if (u.lastActiveAtMs >= yesterdayStart) groups[2].items.push(u);
			else if (u.lastActiveAtMs >= weekStart) groups[3].items.push(u);
			else if (u.lastActiveAtMs >= monthStart) groups[4].items.push(u);
			else groups[5].items.push(u);
			return groups.filter((g) => g.items.length > 0);
		}
		const groups = [
			{
				key: "today",
				label: "Joined Today",
				items: []
			},
			{
				key: "yesterday",
				label: "Joined Yesterday",
				items: []
			},
			{
				key: "week",
				label: "This Week (Last 7 Days)",
				items: []
			},
			{
				key: "month",
				label: "This Month (Last 30 Days)",
				items: []
			},
			{
				key: "earlier",
				label: "Earlier",
				items: []
			}
		];
		for (const u of filteredUsers) if (u.registeredAtMs >= todayStart) groups[0].items.push(u);
		else if (u.registeredAtMs >= yesterdayStart) groups[1].items.push(u);
		else if (u.registeredAtMs >= weekStart) groups[2].items.push(u);
		else if (u.registeredAtMs >= monthStart) groups[3].items.push(u);
		else groups[4].items.push(u);
		return groups.filter((g) => g.items.length > 0);
	}, [
		filteredUsers,
		sortBy,
		nowMs,
		todayStart,
		yesterdayStart,
		weekStart,
		monthStart
	]);
	const filteredThreads = (0, import_react.useMemo)(() => {
		if (chatFilter === "all") return supportThreads;
		return supportThreads.filter((t) => t.status === chatFilter);
	}, [supportThreads, chatFilter]);
	const handleExportUsersCsv = async () => {
		if (filteredUsers.length === 0) {
			showNotice("No users to export.");
			return;
		}
		triggerHaptic("tap");
		const headers = [
			"Name",
			"Email",
			"Provider",
			"Platform",
			"App Version",
			"Active Status",
			"Today Active Time",
			"Total Active Time",
			"Joined (ISO)",
			"Last Active (ISO)"
		];
		const rows = filteredUsers.map((u) => {
			const status = getUserActivityBucket(u);
			const statusLabel = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS ? "Online now" : status === "inactive" ? `Inactive (${formatRelativeAgo(u.lastActiveAtMs, nowMs)})` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
			const todaySecs = u.activeDateEat === todayEat ? u.todayActiveSeconds ?? 0 : 0;
			const totalSecs = u.totalActiveSeconds ?? 0;
			const platformLabel = u.platform === "android" ? "Android" : u.platform === "web" ? "Web" : "";
			const versionLabel = u.appVersion ? `v${u.appVersion}` : "";
			return [
				safeCsvCell(u.displayName.trim() || "Registered User"),
				safeCsvCell(u.email),
				safeCsvCell(u.authProvider === "google" ? "Google" : "Email"),
				safeCsvCell(platformLabel),
				safeCsvCell(versionLabel),
				safeCsvCell(statusLabel),
				safeCsvCell(todaySecs > 0 ? formatActiveDuration(todaySecs) : "0m"),
				safeCsvCell(totalSecs > 0 ? formatActiveDuration(totalSecs) : "0m"),
				safeCsvCell(new Date(u.registeredAtMs).toISOString()),
				safeCsvCell(new Date(u.lastActiveAtMs).toISOString())
			].join(",");
		});
		const csv = `\uFEFF${headers.join(",")}\n${rows.join("\n")}`;
		const filename = `call-analyzer-users-${todayEat}.csv`;
		try {
			await downloadTextFile(filename, csv, "text/csv;charset=utf-8");
			showNotice(`Exported ${filteredUsers.length} user${filteredUsers.length === 1 ? "" : "s"} to CSV.`, "success");
		} catch {
			showNotice("Could not export users CSV.");
		}
	};
	const handleSendReply = async (e) => {
		e.preventDefault();
		if (!selectedThreadUid || !replyText.trim() || sendingReply) return;
		setSendingReply(true);
		try {
			await sendAdminSupportReply({
				threadUid: selectedThreadUid,
				text: replyText.trim(),
				adminName: profileName || "Admin Support"
			});
			setReplyText("");
			triggerHaptic("success");
		} catch (err) {
			showNotice(`Reply failed: ${parseFirestoreReason(err)}`);
		} finally {
			setSendingReply(false);
		}
	};
	const handleToggleThreadStatus = async (thread) => {
		const nextStatus = thread.status === "resolved" ? "open" : "resolved";
		try {
			await setSupportThreadStatus(thread.uid, nextStatus);
			showNotice(nextStatus === "resolved" ? "Marked thread as resolved." : "Reopened support thread.");
		} catch (err) {
			showNotice(`Failed to update status: ${parseFirestoreReason(err)}`);
		}
	};
	const applyBroadcastSample = (sample) => {
		triggerHaptic("tap");
		setBcKind(sample.kind);
		setBcDisplayMode(sample.displayMode);
		setBcAudience(sample.audience);
		setBcTitle(sample.title);
		setBcMessage(sample.message);
		setBcActionLabel(sample.actionLabel);
		setBcActionUrl(sample.actionUrl);
		setBcError(null);
	};
	const handleStartEditBroadcast = (item) => {
		triggerHaptic("tap");
		setBcEditingId(item.id);
		setBcEditingActive(item.active);
		setBcKind(item.kind);
		setBcDisplayMode(item.displayMode);
		setBcAudience(item.audience);
		setBcTitle(item.title);
		setBcMessage(item.message);
		setBcActionLabel(item.actionLabel ?? "");
		setBcActionUrl(item.actionUrl ?? "");
		setBcError(null);
		setBcConfirmDeleteId(null);
		setBcComposerOpen(true);
		window.setTimeout(() => {
			bcComposerRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "nearest"
			});
		}, 120);
	};
	const handleCancelEditBroadcast = () => {
		triggerHaptic("tap");
		setBcEditingId(null);
		setBcEditingActive(true);
		setBcTitle("");
		setBcMessage("");
		setBcActionLabel("");
		setBcActionUrl("");
		setBcError(null);
	};
	const handlePublishBroadcast = async (e) => {
		e.preventDefault();
		setBcError(null);
		const title = bcTitle.trim();
		const message = bcMessage.trim();
		const actionLabel = bcActionLabel.trim();
		const actionUrl = bcActionUrl.trim();
		if (title.length < 2) {
			setBcError("Title must be at least 2 characters.");
			return;
		}
		if (message.length < 4) {
			setBcError("Message must be at least 4 characters.");
			return;
		}
		if (actionUrl && !/^https:\/\/\S+$/i.test(actionUrl)) {
			setBcError("Optional link must start with https://");
			return;
		}
		setBcSubmitting(true);
		try {
			if (bcEditingId) {
				await updateBroadcast(bcEditingId, {
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: bcEditingActive
				});
				const updatedAtMs = Date.now();
				setBroadcasts((prev) => prev.map((b) => b.id === bcEditingId ? {
					...b,
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: bcEditingActive,
					updatedAtMs
				} : b));
				setBcEditingId(null);
				setBcEditingActive(true);
				setBcTitle("");
				setBcMessage("");
				setBcActionLabel("");
				setBcActionUrl("");
				triggerHaptic("success");
				showNotice("Broadcast updated.", "success");
			} else {
				const created = await createBroadcast({
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: true
				});
				setBroadcasts((prev) => [created, ...prev]);
				setBcTitle("");
				setBcMessage("");
				setBcActionLabel("");
				setBcActionUrl("");
				triggerHaptic("success");
				showNotice("Broadcast published to users.", "success");
			}
		} catch (err) {
			setBcError(parseFirestoreReason(err));
		} finally {
			setBcSubmitting(false);
		}
	};
	const handleToggleBroadcast = async (item) => {
		setBcBusyId(item.id);
		try {
			const nextActive = !item.active;
			await toggleBroadcastActive(item.id, nextActive);
			setBroadcasts((prev) => prev.map((b) => b.id === item.id ? {
				...b,
				active: nextActive,
				updatedAtMs: Date.now()
			} : b));
			if (bcEditingId === item.id) setBcEditingActive(nextActive);
			showNotice(nextActive ? "Broadcast activated." : "Broadcast paused.");
		} catch (err) {
			showNotice(`Failed to update broadcast: ${parseFirestoreReason(err)}`);
		} finally {
			setBcBusyId(null);
		}
	};
	const handleDeleteBroadcast = async (id) => {
		setBcBusyId(id);
		try {
			await deleteBroadcast(id);
			setBroadcasts((prev) => prev.filter((b) => b.id !== id));
			setBcConfirmDeleteId(null);
			if (bcEditingId === id) handleCancelEditBroadcast();
			showNotice("Broadcast deleted.");
		} catch (err) {
			showNotice(`Failed to delete broadcast: ${parseFirestoreReason(err)}`);
		} finally {
			setBcBusyId(null);
		}
	};
	const activeMeta = adminCategories.find((cat) => cat.key === activeCategory) ?? adminCategories[0];
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
		children: "Admin access required."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold text-[#08246B] dark:text-white",
						children: "Admin Insights"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: activeMeta.description
					})] }), activeCategory !== "promo" && activeCategory !== "telegram" && activeCategory !== "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: () => void loadAdminData(),
						className: "min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							size: 14,
							className: loading ? "animate-spin" : ""
						}), "Refresh"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
					items: adminCategories,
					activeKey: activeCategory,
					onChange: setActiveCategory,
					showIcons: true,
					ariaLabel: "Admin categories"
				})]
			}),
			activeCategory !== "promo" && activeCategory !== "telegram" && loadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[#FEF2F2] dark:bg-[#EF4444]/10 border border-[#EF4444]/35 px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#B91C1C] dark:text-[#FCA5A5]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "break-words",
					children: loadError
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading,
					onClick: () => void loadAdminData(),
					className: "min-h-[32px] px-3 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-white font-semibold whitespace-nowrap shrink-0 transition-colors",
					children: "Retry"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
				activeKey: activeCategory,
				label: activeMeta.label,
				children: [
					activeCategory === "stats" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Registered Users" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
												size: 15,
												className: "text-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.total
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Total in registry"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Today" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
												size: 15,
												className: "text-[#10B981]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.activeToday
										}),
										onlineNowCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setActiveCategory("users");
											},
											className: "text-[11px] font-mono tabular-nums font-semibold text-[#059669] dark:text-[#6EE7B7] hover:underline inline-flex items-center gap-1.5 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												onlineNowCount,
												" online now · +",
												summary.newDaily,
												" new"
											] })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newDaily,
												" new today"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (Last 7d)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
												size: 15,
												className: "text-[#4FA3F7]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.active7d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newWeekly,
												" new in 7d"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (Last 30d)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
												size: 15,
												className: "text-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.active30d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newMonthly,
												" new in 30d"
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Stickiness (DAU / MAU)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: [summary.stickinessPct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 17 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "7-Day Active Rate"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: [summary.active7dRatePct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#4FA3F7] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 17 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Dormant (30d+ inactive)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.dormant30d
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { size: 17 })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Active Clients & Signups Trend"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: granularity === "daily" ? "Last 14 EAT days (unique active clients & new signups)" : granularity === "weekly" ? "Last 8 weeks (unique active clients & new signups)" : "Last 6 months (unique active clients & new signups)"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										role: "tablist",
										"aria-label": "Stats timeframe",
										className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [
											{
												key: "daily",
												label: "Daily"
											},
											{
												key: "weekly",
												label: "Weekly"
											},
											{
												key: "monthly",
												label: "Monthly"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": granularity === opt.key,
											onClick: () => setGranularity(opt.key),
											className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${granularity === opt.key ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: opt.label
										}, opt.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" }), "New signups"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#4FA3F7]" }), "Active clients"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto pb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-2 items-end h-44 min-w-[440px]",
										style: { gridTemplateColumns: `repeat(${buckets.length}, minmax(0, 1fr))` },
										children: buckets.map((b) => {
											const newH = Math.round(b.newUsers / maxBucketVal * 100);
											const actH = Math.round(b.activeUsers / maxBucketVal * 100);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-center gap-1.5 h-full justify-end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full flex items-end justify-center gap-1 h-32",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														title: `${b.label}: ${b.newUsers} new signups`,
														className: "w-2.5 rounded-t bg-[#FF6A00] transition-all",
														style: {
															height: `${b.newUsers > 0 ? Math.max(8, newH) : 3}%`,
															opacity: b.newUsers > 0 ? 1 : .25
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														title: `${b.label}: ${b.activeUsers} active clients`,
														className: "w-2.5 rounded-t bg-[#4FA3F7] transition-all",
														style: {
															height: `${b.activeUsers > 0 ? Math.max(8, actH) : 3}%`,
															opacity: b.activeUsers > 0 ? 1 : .25
														}
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center leading-tight",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[10px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap",
														children: b.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "block text-[9px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
														children: [
															"+",
															b.newUsers,
															"/",
															b.activeUsers
														]
													})]
												})]
											}, b.key);
										})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
							title: granularity === "daily" ? "Daily Log" : granularity === "weekly" ? "Weekly Log" : "Monthly Log",
							summary: latestBucket ? `${latestBucket.label}: +${latestBucket.newUsers} new · ${latestBucket.activeUsers} active · ${buckets.length} periods` : `${buckets.length} periods`,
							icon: CalendarDays,
							open: logExpanded,
							onToggle: () => setLogExpanded((v) => !v),
							rightHint: logExpanded ? "Collapse" : "Expand",
							contentClassName: "px-4 sm:px-5 pb-3",
							children: (() => {
								const orderedBuckets = [...buckets].reverse();
								const canTrimDaily = granularity === "daily" && orderedBuckets.length > 7;
								const displayedBuckets = canTrimDaily && !showAllDailyLogRows ? orderedBuckets.slice(0, 7) : orderedBuckets;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
									children: displayedBuckets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-[#08246B] dark:text-white",
												children: b.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: b.subLabel
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 font-mono tabular-nums shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#FF6A00] font-semibold",
												children: [
													"+",
													b.newUsers,
													" new"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [b.activeUsers, " active"]
											})]
										})]
									}, b.key))
								}), canTrimDaily && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setShowAllDailyLogRows((v) => !v);
										},
										className: "min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors",
										children: showAllDailyLogRows ? "Show latest 7 days" : `Show all ${orderedBuckets.length} days`
									})
								})] });
							})()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
							title: "UI Preview Lab (Admin Only)",
							summary: `Active: ${PREVIEW_VARIANTS.find((v) => v.version === designVersion)?.label ?? "Main v1.0.4"} · Hidden from normal users & APK`,
							icon: Layers,
							open: previewLabExpanded,
							onToggle: () => setPreviewLabExpanded((v) => !v),
							rightHint: previewLabExpanded ? "Hide" : "Open",
							contentClassName: "px-4 sm:px-5 pb-4 pt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: PREVIEW_VARIANTS.map((variant) => {
									const active = designVersion === variant.version;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setDesignVersion(variant.version);
											showNotice(`Switched admin preview to ${variant.label}.`, "tap");
										},
										className: `rounded-xl border p-3 text-left transition-colors ${active ? "border-[#FF6A00] bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/15" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
													size: 13,
													className: active ? "text-[#FF6A00]" : "text-[#8A93A0]"
												}), variant.label]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${active ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
												children: active ? "Active" : variant.tag
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
											children: variant.note
										})]
									}, variant.version);
								})
							})
						})
					] }),
					activeCategory === "users" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
											children: "Registered Directory"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Showing ",
												filteredUsers.length,
												" of ",
												users.length,
												" account",
												users.length === 1 ? "" : "s",
												onlineNowCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#059669] dark:text-[#6EE7B7] font-semibold",
													children: [
														" ",
														"· ",
														onlineNowCount,
														" visiting now"
													]
												})
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: filteredUsers.length === 0,
									onClick: () => void handleExportUsersCsv(),
									className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										size: 14,
										className: "text-[#FF6A00]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export CSV" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 15,
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563] dark:text-[var(--dark-text-secondary)] pointer-events-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: searchQuery,
											onChange: (e) => setSearchQuery(e.target.value),
											placeholder: "Search registered name or email...",
											className: "w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											value: periodFilter,
											onChange: (v) => setPeriodFilter(v),
											ariaLabel: "Filter users by registration date",
											className: "w-full sm:w-auto",
											options: [
												{
													value: "all",
													label: "All time"
												},
												{
													value: "today",
													label: "Joined today"
												},
												{
													value: "7d",
													label: "Last 7 days"
												},
												{
													value: "30d",
													label: "Last 30 days"
												}
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											value: sortBy,
											onChange: (v) => setSortBy(v),
											ariaLabel: "Sort registered users",
											className: "w-full sm:w-auto",
											options: [
												{
													value: "active",
													label: "Last visit activity"
												},
												{
													value: "newest",
													label: "Newest joined"
												},
												{
													value: "name",
													label: "Name A–Z"
												}
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											{
												key: "all",
												label: "All",
												count: statusCounts.all
											},
											{
												key: "today",
												label: "Active Today",
												count: statusCounts.today
											},
											{
												key: "7d",
												label: "This Week",
												count: statusCounts.week
											},
											{
												key: "inactive",
												label: "Inactive",
												count: statusCounts.inactive
											}
										].map((chip) => {
											const selected = statusFilter === chip.key;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setStatusFilter(chip.key);
												},
												className: `px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors ${selected ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]/60"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chip.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-mono tabular-nums text-[10px] ${selected ? "text-white/90" : "text-[#8A93A0]"}`,
													children: chip.count
												})]
											}, chip.key);
										})
									})
								]
							}),
							loading && users.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Loading registered accounts..."
							}) : filteredUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "No registered users match this filter yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: groupedUsers.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: group.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono tabular-nums font-semibold text-[#FF6A00]",
											children: group.items.length
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: group.items.map((u) => {
											const regDate = new Date(u.registeredAtMs);
											const ecShort = formatEthiopianShort(regDate, calendarPrefs.defaultLang);
											const gcShort = regDate.toLocaleDateString("en-US", {
												month: "short",
												day: "numeric",
												year: "numeric"
											});
											const display = u.displayName.trim() || "Registered User";
											const status = getUserActivityBucket(u);
											const isOnlineNow = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS;
											const todaySecs = u.activeDateEat === todayEat ? u.todayActiveSeconds ?? 0 : 0;
											const totalSecs = u.totalActiveSeconds ?? 0;
											const statusTextClass = isOnlineNow || status === "today" ? "text-[#059669] dark:text-[#6EE7B7]" : status === "7d" ? "text-[#2563EB] dark:text-[#93C5FD]" : "text-[#6B7280] dark:text-[var(--dark-text-secondary)]";
											const statusLabel = isOnlineNow ? todaySecs >= 60 ? `Online now · ${formatActiveDuration(todaySecs)}` : "Online now" : status === "inactive" ? `Inactive · ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
											const platformClientMeta = [
												u.authProvider ? u.authProvider === "google" ? "Google" : "Email" : null,
												u.platform === "android" ? "Android" : u.platform === "web" ? "Web" : null,
												u.appVersion ? `v${u.appVersion}` : null
											].filter(Boolean).join(" · ");
											const durationSummary = todaySecs > 0 && totalSecs > todaySecs ? `${formatActiveDuration(todaySecs)} today · ${formatActiveDuration(totalSecs)} total` : todaySecs > 0 ? `${formatActiveDuration(todaySecs)} today` : totalSecs > 0 ? `${formatActiveDuration(totalSecs)} total` : null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2.5 min-w-0",
														children: [u.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: u.photoURL,
															alt: display,
															referrerPolicy: "no-referrer",
															className: "w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center shrink-0",
															children: firstGraphemes(display || u.email || "U", 1).toLocaleUpperCase()
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs sm:text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
																children: display
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug",
																children: u.email
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 text-[11px] font-semibold",
														children: [platformClientMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-medium",
															children: platformClientMeta
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															className: "text-[#CBD5E1] dark:text-[#4B5563]",
															children: "·"
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1.5 whitespace-nowrap ${statusTextClass}`,
															children: [isOnlineNow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																className: "w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusLabel })]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-2 border-t border-[#E5EBF1] dark:border-[var(--dark-border)]/70 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-1.5 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
															size: 12,
															className: "text-[#FF6A00] shrink-0 mt-0.5"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "leading-snug break-words",
															children: [
																"Joined ",
																ecShort,
																" EC · ",
																gcShort,
																" (",
																formatRelativeAgo(u.registeredAtMs, nowMs),
																")"
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-1.5 sm:justify-end min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
															size: 12,
															className: "text-[#4FA3F7] shrink-0 mt-0.5"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "leading-snug break-words sm:text-right",
															children: [isOnlineNow ? `Visiting now · ${formatDateTime(u.lastActiveAtMs)}` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)} · ${formatDateTime(u.lastActiveAtMs)}`, durationSummary ? ` · ${durationSummary}` : ""]
														})]
													})]
												})]
											}, u.uid);
										})
									})]
								}, group.key))
							})
						]
					}),
					activeCategory === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-12 min-h-[480px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col ${selectedThreadUid ? "hidden lg:flex" : "flex"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 17 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
													children: "User Support Inbox"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														unreadSupportCount,
														" unread · ",
														supportThreads.length,
														" total"
													]
												})]
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5",
										children: [
											{
												key: "all",
												label: "All"
											},
											{
												key: "open",
												label: "Open"
											},
											{
												key: "resolved",
												label: "Resolved"
											}
										].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setChatFilter(f.key),
											className: `px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${chatFilter === f.key ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
											children: f.label
										}, f.key))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex-1 overflow-y-auto divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)] max-h-[500px]",
									children: filteredThreads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-8 text-center space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
												size: 22,
												className: "mx-auto text-[#8A93A0]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: "No support messages yet"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "When users send a message via Chat with Admin, their thread appears here live."
											})
										]
									}) : filteredThreads.map((t) => {
										const active = t.uid === selectedThreadUid;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setSelectedThreadUid(t.uid);
											},
											className: `w-full p-3.5 text-left flex items-start gap-2.5 transition-colors ${active ? "bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/12" : "hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative shrink-0",
												children: [t.userPhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: t.userPhotoUrl,
													alt: t.userName,
													referrerPolicy: "no-referrer",
													className: "w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)]"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center",
													children: firstGraphemes(t.userName || t.userEmail || "U", 1).toLocaleUpperCase()
												}), t.unreadByAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF6A00] ring-2 ring-white dark:ring-[var(--dark-surface)]" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: t.userName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-mono tabular-nums text-[#8A93A0] shrink-0",
															children: formatRelativeAgo(t.lastMessageAtMs, nowMs)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
														children: [t.lastMessageSender === "admin" ? "You: " : "", t.lastMessageText || "Started a conversation"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1.5 pt-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-1.5 py-0.5 rounded text-[9px] font-semibold ${t.status === "resolved" ? "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981]" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]"}`,
															children: t.status === "resolved" ? "Resolved" : "Open"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-[#8A93A0] break-all leading-snug",
															children: t.userEmail
														})]
													})
												]
											})]
										}, t.uid);
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `lg:col-span-7 flex flex-col ${selectedThreadUid ? "flex" : "hidden lg:flex"}`,
								children: !selectedThread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Select a conversation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-xs",
											children: "Choose a user thread from the left to read messages and send a live reply."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setSelectedThreadUid(null),
												"aria-label": "Back to threads",
												className: "lg:hidden w-8 h-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
													children: selectedThread.userName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug",
													children: selectedThread.userEmail
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleToggleThreadStatus(selectedThread),
											className: `min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors ${selectedThread.status === "resolved" ? "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]" : "border-[#10B981]/40 bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#6EE7B7]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedThread.status === "resolved" ? "Reopen" : "Resolve" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: chatScrollRef,
										className: "flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/50 max-h-[360px]",
										children: threadMessages.map((m) => {
											const isAdminMsg = m.senderRole === "admin";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex flex-col ${isAdminMsg ? "items-end" : "items-start"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "mb-1 px-1 text-[10px] font-semibold text-[#8A93A0] inline-flex items-center gap-1",
														children: [isAdminMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
															size: 10,
															className: "text-[#FF6A00]"
														}), isAdminMsg ? "Admin" : m.senderName]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed whitespace-pre-wrap break-words shadow-xs ${isAdminMsg ? "rounded-br-sm bg-[#FF6A00] text-white" : "rounded-tl-sm bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
														children: m.text
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mt-1 px-1 text-[10px] font-mono tabular-nums text-[#8A93A0]",
														children: formatDateTime(m.createdAtMs)
													})
												]
											}, m.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: ADMIN_QUICK_REPLIES.map((qr) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setReplyText(qr),
												className: "px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 text-[10px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-colors",
												children: qr
											}, qr))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleSendReply,
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 800,
												value: replyText,
												onChange: (e) => setReplyText(e.target.value),
												placeholder: `Reply to ${selectedThread.userName}...`,
												className: "flex-1 min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: sendingReply || !replyText.trim(),
												"aria-label": "Send admin reply",
												className: "min-h-[40px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send" })]
											})]
										})]
									})
								] })
							})]
						})
					}),
					activeCategory === "broadcasts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: "Latest App Release (Update Checker)",
								summary: relLoadedFromCloud ? `Live: v${relVersionName} (#${relVersionCode})${relMandatory ? " · Mandatory" : ""}` : `This build: v1.0.9 (#19)`,
								flaticon: "fi-rr-rocket-lunch",
								rightHint: relLoadedFromCloud ? "Live" : "Draft",
								open: releaseManagerOpen,
								onToggle: () => setReleaseManagerOpen((v) => !v),
								contentClassName: "p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSaveLatestRelease,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Only users on an older build code get prompted to update via Telegram."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono tabular-nums px-2.5 py-1 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white shrink-0",
												children: [
													"This build: v",
													"1.0.9",
													" (#",
													19,
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Version Name"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: relVersionName,
														onChange: (e) => setRelVersionName(e.target.value),
														placeholder: "1.0.9",
														maxLength: 32,
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Build Code (integer)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 1,
														max: 1e5,
														step: 1,
														value: relVersionCode,
														onChange: (e) => setRelVersionCode(e.target.value),
														placeholder: "19",
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Telegram / APK Link"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "url",
														value: relApkUrl,
														onChange: (e) => setRelApkUrl(e.target.value),
														placeholder: "https://t.me/callanalyzer_eth",
														maxLength: 300,
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Release Notes (shown in update prompt)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: relNotes,
												onChange: (e) => setRelNotes(e.target.value),
												rows: 2,
												maxLength: 500,
												placeholder: "Optional short highlights for users updating from an older version...",
												className: "w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
											})]
										}),
										relError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#DC2626] dark:text-[#FCA5A5]",
											children: relError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: relMandatory,
													onChange: (e) => setRelMandatory(e.target.checked),
													className: "rounded border-[#CBD5E1] text-[#FF6A00] focus:ring-[#FF6A00]"
												}), "Mark as mandatory update"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [relLoadedFromCloud && relUpdatedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-[#64748B] dark:text-[var(--dark-text-muted)]",
													children: [
														"Live · ",
														formatDateTime(relUpdatedAt),
														relUpdatedBy ? ` by ${relUpdatedBy}` : ""
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: relSaving,
													className: "min-h-[40px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), relSaving ? "Saving..." : "Save Latest Release"]
												})]
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: bcEditingId ? "Edit Broadcast Message" : "New Broadcast Message",
								summary: bcEditingId ? `Editing: ${bcTitle.trim() || "Broadcast"}` : `${activeBroadcastCount} live · Tap to compose & publish`,
								icon: bcEditingId ? Pencil : Megaphone,
								rightHint: bcEditingId ? "Editing" : `${activeBroadcastCount} live`,
								open: bcComposerOpen,
								onToggle: () => setBcComposerOpen((v) => !v),
								className: bcEditingId ? "border-[#FF6A00] ring-1 ring-[#FF6A00]/25" : "",
								contentClassName: "p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									ref: bcComposerRef,
									onSubmit: handlePublishBroadcast,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: bcEditingId ? "Update any field below and save your changes live" : "Users see active broadcasts on launch until they dismiss them"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [bcEditingId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: handleCancelEditBroadcast,
													className: "min-h-[30px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center gap-1 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 }), "Cancel Edit"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-mono tabular-nums text-[#FF6A00] font-semibold shrink-0",
													children: [activeBroadcastCount, " live"]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#EEF2F6] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#08246B] dark:text-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
														size: 12,
														className: "text-[#FF6A00]"
													}), "Broadcast Samples (click to load & edit)"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-mono text-[#8A93A0]",
													children: "t.me/callanalyzer_eth"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: BROADCAST_SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => applyBroadcastSample(sample),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] hover:text-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 transition-colors",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sample.chipLabel })
												}, sample.id))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Category"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcKind,
														onChange: (v) => setBcKind(v),
														ariaLabel: "Broadcast category",
														options: [
															{
																value: "update",
																label: "App Update"
															},
															{
																value: "announcement",
																label: "Announcement"
															},
															{
																value: "tip",
																label: "Helpful Tip"
															},
															{
																value: "urgent",
																label: "Urgent Notice"
															}
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Display Style"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcDisplayMode,
														onChange: (v) => setBcDisplayMode(v),
														ariaLabel: "Broadcast display style",
														options: [
															{
																value: "banner",
																label: "Top Banner"
															},
															{
																value: "ticker",
																label: "Scrolling Ticker Bar"
															},
															{
																value: "ribbon",
																label: "Compact Accent Strip"
															},
															{
																value: "popup",
																label: "Popup Modal"
															}
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Target Audience"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcAudience,
														onChange: (v) => setBcAudience(v),
														ariaLabel: "Broadcast audience",
														options: [
															{
																value: "all",
																label: "All Users"
															},
															{
																value: "android",
																label: "Android APK Only"
															},
															{
																value: "web",
																label: "Web Only"
															}
														]
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-title",
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Title"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono tabular-nums text-[#8A93A0]",
													children: [bcTitle.length, "/100"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "admin-bc-title",
												type: "text",
												maxLength: 100,
												value: bcTitle,
												onChange: (e) => setBcTitle(e.target.value),
												placeholder: `e.g. Call Analyzer v1.0.9 is now available`,
												className: "w-full min-h-[42px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-message",
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Message"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono tabular-nums text-[#8A93A0]",
													children: [bcMessage.length, "/500"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												id: "admin-bc-message",
												rows: 3,
												maxLength: 500,
												value: bcMessage,
												onChange: (e) => setBcMessage(e.target.value),
												placeholder: "Write a concise update or announcement for your users...",
												className: "w-full p-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00] resize-y"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-action-label",
													className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Action Button Label (optional)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "admin-bc-action-label",
													type: "text",
													maxLength: 40,
													value: bcActionLabel,
													onChange: (e) => setBcActionLabel(e.target.value),
													placeholder: "e.g. Download APK / Join Telegram",
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "admin-bc-action-url",
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Action Link (optional, https:// only)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															triggerHaptic("tap");
															setBcActionUrl("https://t.me/callanalyzer_eth");
															if (!bcActionLabel.trim()) setBcActionLabel("Join Telegram");
														},
														className: "text-[10px] font-semibold text-[#FF6A00] hover:underline",
														children: ["Use ", "t.me/callanalyzer_eth"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "admin-bc-action-url",
													type: "url",
													maxLength: 300,
													value: bcActionUrl,
													onChange: (e) => setBcActionUrl(e.target.value),
													placeholder: "https://t.me/callanalyzer_eth",
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														"Live Preview (",
														bcDisplayMode === "ticker" ? "Scrolling Ticker Bar" : bcDisplayMode === "ribbon" ? "Compact Accent Strip" : bcDisplayMode === "popup" ? "Popup Modal" : "Top Banner",
														")"
													]
												})
											}), (() => {
												const previewItem = {
													id: "admin-preview",
													title: bcTitle.trim() || `Call Analyzer v1.0.9 Update`,
													message: bcMessage.trim() || "Please keep your app updated for faster sync & fingerprint security",
													kind: bcKind,
													displayMode: bcDisplayMode,
													audience: bcAudience,
													actionLabel: bcActionLabel.trim() || null,
													actionUrl: bcActionUrl.trim() || null,
													active: true,
													createdBy: "preview",
													createdAtMs: Date.now(),
													updatedAtMs: Date.now()
												};
												if (bcDisplayMode === "ticker") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastTickerCard, { item: previewItem });
												if (bcDisplayMode === "ribbon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastRibbonCard, { item: previewItem });
												if (bcDisplayMode === "popup") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3.5 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: previewItem.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-semibold uppercase tracking-wider text-[#FF6A00] shrink-0",
															children: "Modal Popup"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed break-words",
														children: previewItem.message
													})]
												});
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBannerCard, { item: previewItem });
											})()]
										}),
										bcError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]",
											children: bcError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [bcEditingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-medium text-[#08246B] dark:text-white cursor-pointer select-none",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: bcEditingActive,
													onChange: (e) => setBcEditingActive(e.target.checked),
													className: "w-4 h-4 rounded accent-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (visible to users)" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 ml-auto",
												children: [bcEditingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: bcSubmitting,
													onClick: handleCancelEditBroadcast,
													className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
													children: "Cancel"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: bcSubmitting,
													className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), bcSubmitting ? bcEditingId ? "Saving..." : "Publishing..." : bcEditingId ? "Save Changes" : "Publish Broadcast"]
												})]
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: `Published Broadcasts (${broadcasts.length})`,
								summary: `${activeBroadcastCount} active · ${broadcasts.length - activeBroadcastCount} paused`,
								icon: Layers,
								open: bcListOpen,
								onToggle: () => setBcListOpen((v) => !v),
								contentClassName: "p-4 sm:p-5 space-y-3",
								children: broadcasts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "No broadcasts published yet. Create one above to notify all app users."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
									children: broadcasts.map((item) => {
										const meta = broadcastKindMeta(item.kind);
										const KindIcon = meta.icon;
										const busy = bcBusyId === item.id;
										const confirmingDelete = bcConfirmDeleteId === item.id;
										const isBeingEdited = bcEditingId === item.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `py-3.5 space-y-2 transition-colors ${isBeingEdited ? "bg-[#FFF8F3] dark:bg-[#FF6A00]/10 -mx-2 px-2 rounded-xl" : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-start justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-3 min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${meta.tileClass}`,
														children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
															name: meta.flaticon,
															className: "text-[17px]"
														}) : KindIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindIcon, { size: 17 })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1 space-y-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: `font-semibold ${meta.textClass}`,
																		children: meta.label
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.displayMode === "popup" ? "Popup" : item.displayMode === "ticker" ? "Ticker Bar" : item.displayMode === "ribbon" ? "Accent Strip" : "Banner" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.audience === "all" ? "All users" : item.audience === "android" ? "Android" : "Web" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: `font-semibold ${item.active ? "text-[#059669] dark:text-[#10B981]" : "text-[#8A93A0]"}`,
																		children: item.active ? "Live" : "Paused"
																	}),
																	isBeingEdited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-semibold text-[#FF6A00]",
																		children: "Editing"
																	})] })
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm font-semibold text-[#08246B] dark:text-white break-words",
																children: item.title
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words",
																children: item.message
															}),
															item.actionUrl && /^https:\/\/\S+$/i.test(item.actionUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
																href: item.actionUrl,
																target: "_blank",
																rel: "noopener noreferrer",
																className: "inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF6A00] hover:underline",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.actionLabel || item.actionUrl }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 11 })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[10px] font-mono tabular-nums text-[#8A93A0]",
																children: ["Created ", formatDateTime(item.createdAtMs)]
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5 shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy,
															onClick: () => handleStartEditBroadcast(item),
															"aria-label": `Edit broadcast ${item.title}`,
															className: `min-h-[34px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors disabled:opacity-50 ${isBeingEdited ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 12 }), "Edit"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy,
															onClick: () => void handleToggleBroadcast(item),
															className: "min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-50 text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors",
															children: item.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, {
																size: 13,
																className: "text-[#F59E0B]"
															}), "Pause"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
																size: 13,
																className: "text-[#10B981]"
															}), "Activate"] })
														}),
														confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																onClick: () => void handleDeleteBroadcast(item.id),
																className: "min-h-[34px] px-2.5 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-[11px] font-semibold text-white transition-colors",
																children: "Confirm"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																onClick: () => setBcConfirmDeleteId(null),
																className: "min-h-[34px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "Cancel"
															})]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy,
															onClick: () => setBcConfirmDeleteId(item.id),
															"aria-label": `Delete broadcast ${item.title}`,
															className: "min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-[#EF4444]/15 disabled:opacity-50 flex items-center justify-center transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
														})
													]
												})]
											})
										}, item.id);
									})
								})
							})
						]
					}),
					activeCategory === "promo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoVideoStudio, {}),
					activeCategory === "telegram" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramBotAdminCard, { onNotice: (msg, kind) => showNotice(msg, kind === "success" ? "success" : kind === "error" ? "warning" : "tap") })
				]
			})
		]
	});
}
export { AdminTab };
