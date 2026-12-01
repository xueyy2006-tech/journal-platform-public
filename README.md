# 史学前沿公开期刊目录 / Public History Journal Catalogue

通过 GitHub Pages 浏览期刊、检索中英文题名、作者、年份与 DOI，并访问出版方原文。

这是公开书目快照。当前包含 57 种期刊、35,122 条记录。题名参考译文可能存在自动翻译误差。日期和文章类型应以出版方正式页面为准。

站点直接读取 catalog.json，使用相对路径，可部署到 GitHub Pages 项目子目录。更新时，在平台工程运行 tools/journal-platform/build_public_catalog.py，通过 --database 指定数据库并通过 --output 指定独立发布目录，将生成的静态文件更新到本仓库。

The site searches a public bibliographic snapshot and links to publisher pages. It includes 57 journals and 35,122 records. Reference title translations may contain machine translation errors. Verify article information with the publisher. Serve this directory with any static web server. The platform exporter regenerates the public field allowlist from the source database.

## 本地预览 / Local preview

```sh
python -m http.server 8080
```

打开 / Open http://localhost:8080/.
