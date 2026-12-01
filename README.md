# 史学前沿 · 期刊翻译平台公开浏览版

沿用原工作台的九个研究方向与57种期刊，提供期刊分类、期刊内部年份和卷期目录、独立书评栏目、译文浏览与中英文题名对照。

当前快照包含35,122条文献记录、34,931条题名译文和17,412条明确标记的书评或书评综述。原工作台的19,850条摘要译文保存在本地，公开版显示对应发布状态；摘要正文须经过公开发布核准后另行接入。

可以按期刊、年份、文献类型检索，按卷期进入目录，并用链接分享当前分类、卷期和文章对照。支持English与中英对照切换，手机布局与浏览器前进后退。

数据由平台工程 tools/journal-platform/build_public_catalog.py 生成，使用 --database 指定本地数据库、--output 指定独立静态目录。导出器复用工作台的文献类型判断，公开字段采用白名单。GitHub Pages直接部署根目录。

## Local preview / 本地预览

```sh
python -m http.server 8080
```

打开 http://localhost:8080/。

## English

The public browsing edition retains nine research directions, 57 journals, journal-specific year/volume/issue navigation, a separate book review section and bilingual title reading. The snapshot contains 35,122 bibliographic records, 34,931 title translations and 17,412 explicitly classified book reviews and review essays. Existing local abstract translations have an explicit publication status. Long-form abstract text requires a separately approved public release. Shareable URLs preserve journal, issue, filters and reader selection. Export from the platform database using the public allowlist tool and publish the resulting static directory with GitHub Pages.
