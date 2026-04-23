type AudioKey = 'home' | 'scene'

const contexts = new Map<AudioKey, UniApp.InnerAudioContext>()

export function ensureAudioContext(key: AudioKey, src: string, loop = true) {
  let context = contexts.get(key)

  if (!context) {
    context = uni.createInnerAudioContext()
    context.src = src
    context.loop = loop
    contexts.set(key, context)
  }

  return context
}

export function playBackgroundAudio(key: AudioKey, src: string) {
  const context = ensureAudioContext(key, src, true)

  context.play()
}

export function pauseBackgroundAudio(key: AudioKey) {
  contexts.get(key)?.pause()
}

export function playEffect(src: string) {
  const context = uni.createInnerAudioContext()
  context.src = src
  context.autoplay = true
  context.loop = false
  context.onEnded(() => {
    context.destroy()
  })
}

export function destroyAllAudio() {
  contexts.forEach((context) => context.destroy())
  contexts.clear()
}
