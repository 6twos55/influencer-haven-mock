import {Button} from '@/components/ui/button'
import React from 'react'

const ProfilePage = () => {
  return (
    <div className='px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6'>
      <div className="flex gap-5 items-end justify-end">
        <Button>Edit Profile</Button>
      </div>
    </div>
  )
}

export default ProfilePage