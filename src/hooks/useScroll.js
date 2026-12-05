import { useEffect, useState } from 'react'

/** 监听滚动：全站阅读进度、导航是否转为白底、当前所在章节 */
export function useScrollState(sectionIds) {
  const [progress, setProgress] = useState(0)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState(sectionIds[0])
  const [onDark, setOnDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
        setSolid(window.scrollY > window.innerHeight * 0.7)
        setScrolled(window.scrollY > 160)

        // 进入深色收尾页后，导航与章节点切换为深色模式
        const dark = document.getElementById('contact')
        const isDark = dark ? dark.getBoundingClientRect().top <= 80 : false
        setOnDark(isDark)

        const line = window.innerHeight * 0.42
        let current = sectionIds[0]
        for (const id of sectionIds) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= line) current = id
        }
        setActive(current)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [sectionIds])

  return { progress, solid: solid && !onDark, active, onDark, scrolled }
}

/** 元素进入视口时追加 .is-in，做擦除 / 位移入场 */
export function useReveal(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]:not(.is-in)'))
    if (!nodes.length) return

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )

    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
