import type { Metadata } from "next";
import Link from "next/link";
import { DetailPage, DetailSection, ImagePlaceholder, PageIntro } from "@/components/layout/DetailPage";
import { WorkImage } from "@/components/sections/WorkImage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "/works",
  "Works | 庄司剛",
  "庄司剛の制作物を紹介します。個人制作や一般公開していない作品も、紹介できる範囲で掲載します。",
);

const works = [
  { number: "001", title: "ポートフォリオ", category: "個人制作", type: "WEBSITE", role: "DEVELOPMENT", stack: "Next.js / TypeScript", status: "制作中", description: "庄司剛の経験・技術・考え方を伝え、Web制作・開発のご相談につなげるポートフォリオサイト。", href: "/", image: null },
  { number: "002", title: "確定申告・資産管理", category: "私的利用", type: "WEB APPLICATION", role: "DEVELOPMENT", stack: "Java / Spring Framework / PHP", status: null, description: "個人事業主として自身の資産を管理するために、私的利用を目的として制作したWebアプリケーション。", href: null, image: { src: "/images/Achievements/manetax_achievements.webp", alt: "マネタックスの資産管理ダッシュボード", width: 1672, height: 941 } },
  { number: "003", title: "掲載準備中", category: "未掲載", type: "未掲載", role: "未掲載", stack: "未掲載", status: "掲載準備中", description: "制作内容・担当範囲・使用技術は、紹介できる情報を確認後に掲載します。", href: null, image: null },
  { number: "004", title: "掲載準備中", category: "未掲載", type: "未掲載", role: "未掲載", stack: "未掲載", status: "掲載準備中", description: "制作内容・担当範囲・使用技術は、紹介できる情報を確認後に掲載します。", href: null, image: null },
];

export default function WorksPage() {
  return (
    <DetailPage current="/works">
      <PageIntro title="WORKS" subtitle="つくったもの。関わったもの。" description="個人制作やWeb制作など、自身が手がけた制作物を紹介します。一般公開していない作品も、紹介できる範囲で掲載します。" topics={["WEB", "MOBILE", "SYSTEM", "CLOUD", "PRODUCT"]} />
      <DetailSection number="01" title="SELECTED WORKS">
        <p className="detail-muted works-disclosure">準備中の項目は掲載用の仮枠です。</p>
        <div className="selected-works">
          {works.map((work) => (
            <article className="selected-work" key={work.number}>
              {work.image ? (
                <WorkImage {...work.image} />
              ) : <ImagePlaceholder label="準備中..." />}
              <div className="selected-work__copy">
                <p className="micro-label">PROJECT / {work.number}</p>
                <h3>{work.title}</h3>
                <dl className="work-spec">
                  <div><dt>CATEGORY</dt><dd>{work.category}</dd></div>
                  <div><dt>TYPE</dt><dd>{work.type}</dd></div>
                  <div><dt>ROLE</dt><dd>{work.role}</dd></div>
                  <div><dt>STACK</dt><dd>{work.stack}</dd></div>
                  {work.status && <div><dt>STATUS</dt><dd>{work.status}</dd></div>}
                </dl>
                <p className="selected-work__description">{work.description}</p>
                {work.href ? <Link className="text-link" href={work.href}>VIEW SITE</Link> : work.status === "掲載準備中" && <p className="micro-label">CASE / 準備中</p>}
              </div>
            </article>
          ))}
        </div>
      </DetailSection>
    </DetailPage>
  );
}