import VinylPodstrankaObsah, { vinylPodstrankaMetadata } from '../VinylPodstrankaObsah'
import { VINYL_CLICK } from '@/lib/vinylPodstranky'

export const revalidate = 0

export const metadata = vinylPodstrankaMetadata(VINYL_CLICK)

export default function VinylClickPage() {
  return <VinylPodstrankaObsah p={VINYL_CLICK} />
}
