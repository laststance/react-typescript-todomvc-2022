import type { RenderResult } from '@testing-library/react'
import { render } from '@testing-library/react'
import type React from 'react'
import { BrowserRouter } from 'react-router-dom'

import type { AppState } from './dataStructure'
import { useAppStateStore } from './dataStructure'

const defaultValue: AppState = {
  todoList: [],
}

export const TestRenderer = (
  ui: React.ReactElement,
  initialAppStateValue: AppState = defaultValue,
): RenderResult => {
  useAppStateStore.setState({ appState: initialAppStateValue })

  return render(<BrowserRouter>{ui}</BrowserRouter>)
}
