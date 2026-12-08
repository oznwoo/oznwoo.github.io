import { Page } from "@/components/layout/Page"
import { ResumeCardHeader } from "@/components/resume/ResumeCardHeader"
import { TimelineItem } from "@/components/resume/TimelineItem"
import {
  CORE_SKILLS,
  EXP_COLS,
  RESUME_HEADER_COLOR,
  type TimelineEntry,
} from "@/data/resume"
import { SkillIcon } from "@/lib/skillIcons"
import { Reveal } from "@/components/ui/Reveal"
import { TitleWhisper } from "@/components/ui/TitleWhisper"
import { useSlideReveal } from "@/hooks/useSlideReveal"
import { useIsMobile } from "@/hooks/useIsMobile"

export function PageResume({ isActive = true }: { isActive?: boolean }) {
  const education = EXP_COLS.find((col) => col.title === "교육")
  const activity = EXP_COLS.find((col) => col.title === "활동")
  const award = EXP_COLS.find((col) => col.title === "수상")
  const certificate = EXP_COLS.find((col) => col.title === "자격증")
  const language = EXP_COLS.find((col) => col.title === "어학")

  // 페이지 전환이 끝나면 카테고리 헤더(EDUCATION 등)와 그 내용이 한 덩어리로
  // 위에서 아래로 나타난다. 페이지 라벨(RESUME)과 "이력" 타이틀만 고정.
  // 데스크톱은 2열 그리드(교육·활동 / 수상·자격증 / 스킬·어학)라 같은 가로
  // 행끼리 한 타이밍에 등장하고, 모바일은 세로 1열이라 여섯 블록을 조금씩
  // 늦춰 계단식으로 등장시킨다. 계단 간격은 전 페이지 공통 100ms.
  const isMobile = useIsMobile()
  const eduRevealed = useSlideReveal(isActive)
  const actRevealed = useSlideReveal(isActive, isMobile ? 850 : 750)
  const awardRevealed = useSlideReveal(isActive, isMobile ? 950 : 850)
  const certRevealed = useSlideReveal(isActive, isMobile ? 1050 : 850)
  const skillRevealed = useSlideReveal(isActive, isMobile ? 1150 : 950)
  const langRevealed = useSlideReveal(isActive, isMobile ? 1250 : 950)

  return (
    <Page>
      <div>
        <span
          style={{ fontFamily: "var(--font-mono)" }}
          className="text-xs text-[#0C0F1A]/45 tracking-[0.04em] uppercase"
        >
          Resume
        </span>
        <div className="mt-1 mb-3 flex items-baseline gap-3 sm:mb-6 sm:gap-4 md:mb-8">
          <h2
            style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
            className="text-[clamp(1.1rem,5vw,2.2rem)] text-[#0C0F1A]"
          >
            이력
          </h2>
          {/* 블록 등장(데스크톱 마지막 행 950ms, 모바일 마지막 블록 1250ms)과
              Reveal 0.7s 전환이 끝난 뒤에 시작 */}
          <TitleWhisper isActive={isActive} delayMs={isMobile ? 1950 : 1650}>
            기초는 이렇게 쌓아 왔습니다
          </TitleWhisper>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:gap-x-8 sm:gap-y-6 md:grid-cols-2 md:gap-x-14 md:gap-y-10">
          <TimelineBlock
            label="Education"
            items={education?.items}
            show={eduRevealed}
          />
          <TimelineBlock
            label="Activities"
            items={activity?.items}
            show={actRevealed}
          />
          <TimelineBlock
            label="Awards"
            items={award?.items}
            show={awardRevealed}
          />
          <TimelineBlock
            label="Certifications"
            items={certificate?.items}
            show={certRevealed}
          />
          <div>
            <Reveal show={skillRevealed}>
              <ResumeCardHeader label="Skills" color={RESUME_HEADER_COLOR} />
              <div className="grid grid-cols-4 gap-x-2 gap-y-1.5 sm:gap-x-6 sm:gap-y-3">
                {CORE_SKILLS.map((item) => (
                  <div
                    key={item}
                    className="group flex items-center gap-1.5 sm:gap-2"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-md border border-[#0C0F1A]/10 p-[3px] text-[#0C0F1A]/45 transition-colors duration-150 group-hover:border-[#4F6EF7]/40 group-hover:text-[#4F6EF7] sm:h-6 sm:w-6 sm:p-[5px]">
                      <SkillIcon name={item} />
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-body)" }}
                      className="text-[9px] font-light text-[#0C0F1A]/60 transition-colors duration-150 group-hover:text-[#0C0F1A]/80 sm:text-xs"
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <TimelineBlock
            label="Language"
            items={language?.items}
            show={langRevealed}
          />
        </div>
      </div>
    </Page>
  )
}

// 헤더 + 타임라인 항목 목록 — 교육·활동·수상·자격증 블록이 모두 같은 모양이다
function TimelineBlock({
  label,
  items = [],
  show,
}: {
  label: string
  items?: TimelineEntry[]
  show: boolean
}) {
  return (
    <div>
      <Reveal show={show}>
        <ResumeCardHeader label={label} color={RESUME_HEADER_COLOR} />
        <div className="space-y-1.5 sm:space-y-3 md:space-y-4">
          {items.map((item) => (
            <TimelineItem key={item.name} item={item} />
          ))}
        </div>
      </Reveal>
    </div>
  )
}
