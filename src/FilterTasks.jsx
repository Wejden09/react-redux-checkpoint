import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from './Features/tasksSlice'

function FilterTasks() {
  const dispatch = useDispatch()
  const currentFilter = useSelector(state => state.tasks.filter)

  const Btn = ({id, label}) => {
    return (
      <button 
        onClick={() => dispatch(setFilter(id))}
        style={{ 
          fontWeight: currentFilter === id ? 'bold' : 'normal',
          margin: '0 5px'
        }}
      >
        {label}
      </button>
    )
  }

  return (
    <div>
      <h2>Filter Tasks</h2>
      <Btn id="all" label="All" />
      <Btn id="Done" label="Done" />
      <Btn id="Not Done" label="Not Done" />
    </div>
  )
}

export default FilterTasks