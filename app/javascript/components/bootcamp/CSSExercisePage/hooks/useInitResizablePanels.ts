import { useLayoutEffect } from 'react'
import { useResizablePanels } from '../../JikiscriptExercisePage/hooks/useResize'
import { useCSSExercisePageStore } from '../store/cssExercisePageStore'

export function useInitResizablePanels() {
  const { setPanelSizes } = useCSSExercisePageStore()
  const {
    primarySize: LHSWidth,
    secondarySize: RHSWidth,
    handleMouseDown: handleWidthChangeMouseDown,
  } = useResizablePanels({
    initialSize: Math.min(800, Math.round(window.innerWidth * 0.5)),
    direction: 'horizontal',
    localStorageId: 'frontend-training-page-size',
    onChange: (panelSizes) => {
      setPanelSizes({
        LHSWidth: panelSizes.primarySize,
        RHSWidth: panelSizes.secondarySize,
      })
    },
  })

  // load in the stored panel sizes before mount
  useLayoutEffect(() => {
    setPanelSizes({
      LHSWidth,
      RHSWidth,
    })
  }, [])

  return {
    LHSWidth,
    RHSWidth,
    handleWidthChangeMouseDown,
  }
}
