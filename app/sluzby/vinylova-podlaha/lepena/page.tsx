import VinylPodstrankaObsah, { vinylPodstrankaMetadata } from '../VinylPodstrankaObsah'
import { VINYL_LEPENA } from '@/lib/vinylPodstranky'

export const revalidate = 0

export const metadata = vinylPodstrankaMetadata(VINYL_LEPENA)

export default function VinylLepenaPage() {
  return <VinylPodstrankaObsah p={VINYL_LEPENA} />
}
