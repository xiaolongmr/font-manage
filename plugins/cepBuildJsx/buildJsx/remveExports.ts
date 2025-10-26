
export default function removeExports() {
    return {
        name: 'removeExports-file',
        generateBundle(options, bundle) {
            for (const fileName in bundle) {
                if (bundle[fileName].isEntry && fileName.includes('index.js')) {
                    // console.log('fileName====>>>', fileName);
                    //删除exports.后面的内容
                    bundle[fileName].code = bundle[fileName].code.replace(/exports\..+/g, '');
                }
            }
        },
    }
}
