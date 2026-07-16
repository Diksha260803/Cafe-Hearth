const imageModules = import.meta.glob("../assets/images/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default"
})

const videoModules = import.meta.glob("../assets/videos/*.{mp4,webm,mov}", {
  eager: true,
  import: "default"
})

const findAsset = (modules, fileName) => {
  const entry = Object.entries(modules).find(([path]) => path.endsWith(`/${fileName}`))
  return entry ? entry[1] : null
}

export const getImageAsset = (fileName) => findAsset(imageModules, fileName)
export const getVideoAsset = (fileName) => findAsset(videoModules, fileName)
