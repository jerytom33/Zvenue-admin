import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLocations } from './locations-provider'

export function LocationsPrimaryButtons() {
  const { setOpen } = useLocations()
  return (
    <div className='flex gap-2'>
      <Button className='space-x-1' onClick={() => setOpen('add')}>
        <span>Add Location</span> <Plus size={18} />
      </Button>
    </div>
  )
}
