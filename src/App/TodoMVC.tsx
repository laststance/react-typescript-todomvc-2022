import type React from 'react'
import { useEffect } from 'react'

import { LocalStorageKey, useAppStateStore } from '../dataStructure'

import Copyright from './Copyright'
import NewTodoInput from './NewTodoInput'
import { Layout } from './style'
import TodoList from './TodoList'
import UnderBar from './UnderBar'

const TodoMVC: React.FC = () => {
  const appState = useAppStateStore((state) => state.appState)

  // if appState has changes, save it LocalStorage.
  useEffect((): void => {
    window.localStorage.setItem(
      LocalStorageKey.APP_STATE,
      JSON.stringify(appState), // convert JavaScript Object to string
    )
  }, [appState])

  return (
    <Layout>
      <section className="todoapp">
        <NewTodoInput />
        {appState.todoList.length ? (
          <>
            <TodoList />
            <UnderBar />
          </>
        ) : null}
      </section>
      <Copyright />
    </Layout>
  )
}

export default TodoMVC
