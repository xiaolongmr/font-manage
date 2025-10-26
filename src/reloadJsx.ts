//1699803160661
import { evalFile } from '../plugins/csInterface/cep'
/*加载jsx代码*/
export function reloadJsx(fn: Function) {
  evalFile("/Users/sf/Documents/workspace/cep/8.vitePlugins/dist/jsx/index.js").then(() => {
    console.log('reload jsx success')
    fn && fn()
  })
}