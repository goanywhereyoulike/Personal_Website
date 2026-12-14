# Licensing / 授权范围

This repository contains open-source software and separately protected portfolio
content. It does not grant a single license to every file or every part of a file.

| Material | Terms |
| --- | --- |
| Original software implementation | [MIT License](LICENSE) |
| Original portfolio images, résumé files, and written content | [All Rights Reserved](CONTENT_LICENSE.md) |
| Third-party software, images, marks, and other material | Their respective owners' terms; see [third-party notices](THIRD_PARTY_NOTICES.md) |

## Software

The MIT License applies to the original software implementation in this
repository: React components and application logic, TypeScript types and data
structures, CSS, shader code, build scripts, and development/deployment
configuration. Technical setup and implementation documentation is also covered
by MIT, excluding any personal portfolio content reproduced within it.

You may use, modify, and redistribute the covered code, including commercially,
subject to the copyright and license notice requirements in [LICENSE](LICENSE).
The standard MIT license text is reproduced without additional restrictions on
the covered software. The scope exclusions below identify separate content;
they do not restrict reuse of the code itself.

## Portfolio content and mixed files

The MIT License does **not** cover portfolio artwork, résumé documents, branding
artwork, or original portfolio prose. These remain subject to
[CONTENT_LICENSE.md](CONTENT_LICENSE.md), even when embedded in a code file or
copied into a generated build.

In particular:

- `src/content.ts` and `src/portfolio-meta.json`: types, data structures, and implementation are MIT; original
  biographies, experience descriptions, project descriptions, image descriptions,
  and other portfolio prose are reserved.
- `src/App.tsx`: component logic is MIT; embedded original portfolio copy and
  personal branding artwork are reserved.
- `scripts/postbuild.mjs` and `index.html`: build logic and document structure are
  MIT; original portfolio descriptions and sharing metadata are reserved.
- Images, résumé files, and other portfolio media are reserved regardless of
  their directory or file extension. See the content license for current paths.

If you reuse the site for your own portfolio, retain the MIT notice for the code
and replace the images, résumé files, personal copy, branding, contact details,
social links, and site registration identifiers with your own material.
Public availability does not grant permission to republish the reserved content.
Nothing here overrides rights granted by applicable law or by a platform's own
terms. Linked project repositories have their own licenses; this repository's
MIT License does not change them.

## 中文说明

本仓库将代码与作品集内容分别授权：

- **代码：MIT License。** 原创组件逻辑、类型与数据结构、CSS、着色器代码、
  构建脚本、开发及部署配置，以及技术使用文档，按 [MIT 许可证](LICENSE) 开源。
  可依许可证使用、修改、分发及商用，并保留版权及许可声明。
- **作品图片 / 简历 / 原创文字：All Rights Reserved（保留所有权利）。**
  图片、简历、个人品牌图形及原创作品集文案不包含在 MIT 授权范围内。
  即使文字嵌在 `src/content.ts`、`src/portfolio-meta.json`、`src/App.tsx`、`scripts/postbuild.mjs`、
  `index.html` 或生成的页面中，也适用 [内容版权声明](CONTENT_LICENSE.md)。
- **第三方材料：遵循各自条款。** 本仓库不重新授权依赖、第三方图片或标志，
  也不改变链接到的其他项目的许可证。

复用代码搭建自己的作品集时，请保留 MIT 声明，并替换作品图片、简历、个人文案、
品牌图形、联系方式、社交链接及备案信息。公开可见不等于获得这些内容的再发布授权。
本声明不限制适用法律或平台条款另行赋予的权利。
