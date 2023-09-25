
const resizeImage = async (img, width, height) => {
    const canvas = document.createElement('canvas'),
    ctx = canvas.getContext('2d')

    canvas.width = width;
    canvas.height = height;
    if(img.naturalWidth !== 0) { // here we are sure our image is loaded
        ctx.imageSmoothingEnabled = false
        ctx.drawImage(img, 0, 0, width, height);

        return canvas.toDataURL();
    } else {
        return img.src
    }
}

export default resizeImage
