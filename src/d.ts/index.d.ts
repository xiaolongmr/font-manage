declare namespace App {
    /**用户信息*/
    type User = {
        mail: string
        name: string
        status: 'loggedIn' | 'notLoggedIn'
    }

    /**字体列表 */
    type Fonts = {
        length: string
        list: Font[]
    }

    /**字体系列 */
    type Font = {
        /**系列名词 */
        family: string
        /**系列内容 */
        children: SubFont[]
    }

    /**子字体 */
    type SubFont = {
        /**系列名词 */
        family: string
        /**名字 */
        name: string
        /**字重 */
        style: string
        /**发布脚本名称*/
        postScriptName: string
    }

    /**过滤 */
    type Filter = {
        /**搜索 */
        search: string
    }
}