// ============================================================================
// GoLanka — Crisp Editorial SVG Icons & Sri Lanka Island Map Geometry
// ============================================================================

window.GOLANKA_MAP = {
  // Geographically calibrated Sri Lanka silhouette for viewBox="0 0 320 460"
  // Matches pin formula: x = 35 + ((lng - 79.55)/2.45)*250, y = 25 + ((9.90 - lat)/4.05)*410
  islandPath:
    "M 104 32 " +
    "C 118 33, 134 44, 146 62 " +
    "C 155 75, 165 88, 178 109 " +
    "C 191 130, 204 148, 212 164 " +
    "C 219 178, 232 204, 245 228 " +
    "C 256 249, 265 276, 271 304 " +
    "C 275 324, 272 344, 262 362 " +
    "C 252 379, 238 391, 216 402 " +
    "C 195 413, 168 424, 142 429 " +
    "C 122 432, 105 425, 93 413 " +
    "C 81 400, 74 378, 69 354 " +
    "C 64 331, 61 302, 59 272 " +
    "C 57 242, 54 214, 56 190 " +
    "C 58 168, 65 144, 71 120 " +
    "C 76 99, 75 76, 79 56 " +
    "C 83 41, 93 32, 104 32 Z",

  // Central Highlands topographic contour ring
  highlandContourOuter:
    "M 142 256 C 168 252, 198 274, 205 308 C 212 340, 192 368, 164 370 C 136 372, 117 346, 118 312 C 119 282, 124 259, 142 256 Z",

  highlandContourInner:
    "M 152 282 C 170 280, 187 295, 190 317 C 193 336, 179 351, 162 351 C 145 351, 134 335, 136 314 C 137 296, 140 284, 152 282 Z",

  // Scenic railway & heritage route curve connecting Sigiriya -> Kandy -> Ella -> Yala -> Mirissa -> Galle
  heritageRoutePath:
    "M 158 222 Q 144 255 146 289 Q 166 312 188 332 Q 218 354 236 382 Q 186 418 128 425 Q 114 423 103 417"
};
