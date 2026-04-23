import { assets } from './assets'

export type NormalizedPlacementRegion = {
  key: string
  x0: number
  x1: number
  y0: number
  y1: number
}

export const diyCanvasConfig = {
  design: {
    width: 859,
    height: 1157,
    brushRadius: 44,
    gridSize: 28,
    completeThreshold: 0.72,
  },
  cover: {
    width: 1236,
    height: 1287,
    brushRadius: 54,
    gridSize: 30,
    completeThreshold: 0.66,
  },
} as const

export const framePieceDefinitions = [
  {
    key: 'outline1',
    label: '轮廓1',
    buttonImage: assets.process.frameOutline1Button,
    pieceImage: assets.process.frameOutline1,
    targetStyle: {
      width: '45%',
      left: '27.4%',
      top: '34.6%',
      zIndex: 2,
    },
  },
  {
    key: 'outline2',
    label: '轮廓2',
    buttonImage: assets.process.frameOutline2Button,
    pieceImage: assets.process.frameOutline2,
    targetStyle: {
      width: '39%',
      left: '30.7%',
      top: '60.8%',
      zIndex: 1,
    },
  },
  {
    key: 'outline3',
    label: '轮廓3',
    buttonImage: assets.process.frameOutline3Button,
    pieceImage: assets.process.frameOutline3,
    targetStyle: {
      width: '46%',
      left: '27.1%',
      top: '6.2%',
      zIndex: 3,
    },
  },
] as const

export const coverPatternPieceDefinitions = [
  { key: 'pattern1', label: '图案1', buttonImage: assets.process.pattern1Button, cursorImage: assets.process.pattern1Cursor },
  { key: 'pattern2', label: '图案2', buttonImage: assets.process.pattern2Button, cursorImage: assets.process.pattern2Cursor },
  { key: 'pattern3', label: '图案3', buttonImage: assets.process.pattern3Button, cursorImage: assets.process.pattern3Cursor },
  { key: 'pattern4', label: '图案4', buttonImage: assets.process.pattern4Button, cursorImage: assets.process.pattern4Cursor },
] as const

export const assemblePieceDefinitions = [
  { key: 'piece1', label: '图案1', buttonImage: assets.process.assemblePiece1Button, cursorImage: assets.process.assemblePiece1Cursor },
  { key: 'piece2', label: '图案2', buttonImage: assets.process.assemblePiece2Button, cursorImage: assets.process.assemblePiece2Cursor },
  { key: 'piece3', label: '图案3', buttonImage: assets.process.assemblePiece3Button, cursorImage: assets.process.assemblePiece3Cursor },
  { key: 'piece4', label: '图案4', buttonImage: assets.process.assemblePiece4Button, cursorImage: assets.process.assemblePiece4Cursor },
] as const

export const assembleTargetKeys = ['topLeft', 'topRight', 'bottomLeft', 'bottomCenter'] as const
export type AssembleTargetKey = (typeof assembleTargetKeys)[number]

export const coverPatternTargetKeys = ['left', 'right'] as const
export type CoverPatternTargetKey = (typeof coverPatternTargetKeys)[number]

export const coverPatternTargetRegions: ReadonlyArray<NormalizedPlacementRegion & { key: CoverPatternTargetKey }> = [
  {
    key: 'left',
    x0: 0,
    x1: 0.5,
    y0: 0,
    y1: 1,
  },
  {
    key: 'right',
    x0: 0.5,
    x1: 1,
    y0: 0,
    y1: 1,
  },
] as const

export const assembleTargetRegions: ReadonlyArray<NormalizedPlacementRegion & { key: AssembleTargetKey }> = [
  {
    key: 'topLeft',
    x0: 0.14,
    x1: 0.42,
    y0: 0.12,
    y1: 0.38,
  },
  {
    key: 'topRight',
    x0: 0.58,
    x1: 0.86,
    y0: 0.12,
    y1: 0.38,
  },
  {
    key: 'bottomLeft',
    x0: 0.24,
    x1: 0.44,
    y0: 0.7,
    y1: 0.94,
  },
  {
    key: 'bottomCenter',
    x0: 0.42,
    x1: 0.79,
    y0: 0.68,
    y1: 0.98,
  },
] as const
