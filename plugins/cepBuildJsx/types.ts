export type CepBuildJsxParams = {
    root: string;
    input: string
    output: string
    env?: 'dev' | 'prod'
    onChange?: (v: CepBuildJsxParams) => void
    onEnd?: () => void
}