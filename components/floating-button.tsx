
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'


export default function FloatingButton() {
    return (
        <Link href="/createpost">
            <div className='fixed bottom-8 right-8 z-50'>
                <Button 
                    size="lg"
                    className='w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow'
                >
                    <Plus className='w-6 h-6' />
                </Button>
            </div>
        </Link>
    )
}