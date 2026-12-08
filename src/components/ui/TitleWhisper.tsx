import { useEffect, useState, type CSSProperties } from "react"

interface TitleWhisperProps {
  // 페이지가 현재 화면에 있는지 — 들어올 때마다 연출을 처음부터 다시 재생한다
  isActive: boolean
  // 페이지의 다른 등장 연출(Reveal)이 모두 끝난 뒤에 시작하도록 기다릴 시간
  delayMs: number
  children: string
}

// 왼쪽→오른쪽으로 드러나는 시간, 다 드러난 뒤 머무는 시간, 사라지는 시간
const WIPE_MS = 900
const HOLD_MS = 1400
const FADE_MS = 600

type Phase = "idle" | "in" | "out"

// 페이지 타이틀 오른쪽에 붙는 한 줄 설명. About의 "AI 시대일수록, 기초가
// 실력입니다."에서 이어지는 문장을, 페이지 연출이 다 끝난 뒤 왼쪽부터 쓱
// 드러냈다가 잠깐 머물고 사라지게 해 타이틀에 여운만 남긴다.
export function TitleWhisper({
  isActive,
  delayMs,
  children,
}: TitleWhisperProps) {
  const [phase, setPhase] = useState<Phase>("idle")

  useEffect(() => {
    if (!isActive) {
      setPhase("idle")
      return
    }
    const showTimer = setTimeout(() => setPhase("in"), delayMs)
    const hideTimer = setTimeout(
      () => setPhase("out"),
      delayMs + WIPE_MS + HOLD_MS,
    )
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [isActive, delayMs])

  const style: CSSProperties =
    phase === "in"
      ? {
          clipPath: "inset(0 0 0 0)",
          opacity: 1,
          transition: `clip-path ${WIPE_MS}ms cubic-bezier(0.16,1,0.3,1)`,
        }
      : phase === "out"
        ? {
            clipPath: "inset(0 0 0 0)",
            opacity: 0,
            transition: `opacity ${FADE_MS}ms ease-out`,
          }
        : { clipPath: "inset(0 100% 0 0)", opacity: 1, transition: "none" }

  return (
    <span
      style={{ fontFamily: "var(--font-body)", ...style }}
      className="whitespace-nowrap text-[11px] font-normal text-[#0C0F1A]/45 sm:text-sm"
    >
      {children}
    </span>
  )
}
