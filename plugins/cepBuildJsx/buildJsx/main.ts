import { rollup } from 'rollup';
import chokidar from 'chokidar';
import typescript from '@rollup/plugin-typescript';
import babel from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import fs from "fs"
import path from 'path';
import removeExports from "./remveExports"
import { CepBuildJsxParams } from '../types';

let g_start = false
export async function startWatchBuild(options: CepBuildJsxParams) {
  if (g_start) return console.log('[CepBuildJSX] 已启动监听');
  g_start = true;
  console.log('[CepBuildJSX] 开启监听编译JSX');
  const { input } = options
  const watcher = chokidar.watch(input);

  watcher.on('change', async () => {
    await buildJsx(options)
    options.onChange && options.onChange(options)
  });

  // 初始化编译
  await watcher.emit('change');
}


export async function buildJsxByProd(options: CepBuildJsxParams) {
  return await buildJsx(options)
  // return await buildJsx("src/jsx/index.ts", "dist/jsx/index.js", 'prod')
}

async function buildJsx(options: CepBuildJsxParams) {
  const { input, output, env } = options
  const bundle = await rollup({
    input: input,
    plugins: [
      removeExports(),
      resolve(),
      commonjs(),
      typescript({
        compilerOptions: {
          target: 'es3',
          strict: false,
          lib: ["dom", "es6"],
          // allowJs:true,
          useDefineForClassFields: false,//当设置为 true 时，类字段将使用 defineProperty 的方式进行定义，而不是直接赋值
          noEmit: true,
          emitDeclarationOnly: true,
          allowImportingTsExtensions: false,//允许导入.ts文件
          ignoreDeprecations: "5.0",
          // downlevelIteration: true,
          // importHelpers: true,
          // esModuleInterop:true
        },
        include: [
          'src/jsx/**/*.ts',
          'src/jsx/*.ts',
          'src/utils/*.ts',
        ],
      }),
      babel({
        babelHelpers: 'bundled',
        presets: [
          [
            '@babel/preset-env',
            {
              targets: {
                ie: '9', // 或者 'es3'
              },
            },
          ]
        ]
      }),
      terser({
        compress: false,
        mangle: false
      }),
    ]
  });

  await bundle.write({
    file: output,
    format: 'cjs'
  });

  console.log('[CepBuildJSX] 重新写入加载JSX文件');
  let jsPath = path.join(options.root, output)
  jsPath = jsPath.replace(/\\/g, '/')

  const writeTsPath = path.join(options.root, 'src/reloadJsx.ts')
  if (env == 'dev') {
    fs.writeFileSync(writeTsPath, joinDevCode(jsPath))
  } else {
    const jsxCode = fs.readFileSync(jsPath, 'utf-8')
    fs.writeFileSync(writeTsPath, joinProdCode(jsxCode))
  }
}

function joinProdCode(code: string) {
  return `
//${Date.now()}
import { CSInterface } from '../plugins/csInterface/cep'
export function reloadJsx(fn: Function) {
  var cs = new CSInterface();
  cs.evalScript(\`${code}\`, (res: any) => {
    if (res && res.indexOf('Error') > -1) {
        //@ts-ignore
        alert(res)
    }else{
      fn && fn()
    }
  });
  return true
}`
}
function joinDevCode(path: string) {
  return `//${Date.now()}
import { evalFile } from '../plugins/csInterface/cep'
/*加载jsx代码*/
export function reloadJsx(fn: Function) {
  evalFile("${path}").then(() => {
    console.log('reload jsx success')
    fn && fn()
  })
}`
}