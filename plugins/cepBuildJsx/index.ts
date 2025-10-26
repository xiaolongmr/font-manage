import { startWatchBuild, buildJsxByProd } from "./buildJsx"
import { CepBuildJsxParams } from "./types";

/**
 * 编译jsx的插件
 */
export function cepBuildJsx(options: CepBuildJsxParams) {
    return {
        name: 'transform-file',
        async buildStart() {
            if (process.env.NODE_ENV === 'production') {
                console.log('[cepPlugin]正式环境');
                await buildJsxByProd(Object.assign({}, options, { env: 'prod' }))
            }
        },
        configResolved(config: any) {
            if (!config.isProduction) {
                console.log('[cepPlugin]开发环境');
                startWatchBuild(Object.assign({}, options, { env: 'dev' })) //开启监听
            }
        }
    }
}

