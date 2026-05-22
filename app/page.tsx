import { Header } from "@/components/magazine/header"
import { CoverSection } from "@/components/magazine/cover-section"
import { EditorNote } from "@/components/magazine/editor-note"
import { MagazinePlan } from "@/components/magazine/magazine-plan"
import { ContentsSection } from "@/components/magazine/contents-section"
import { TourSection } from "@/components/magazine/tour-section"
import { FeaturesSection } from "@/components/magazine/features-section"
import { ArtistsSection } from "@/components/magazine/artists-section"
import { ReaderAccessSection } from "@/components/magazine/reader-access-section"
import { SongsSection } from "@/components/magazine/songs-section"
import { Footer } from "@/components/magazine/footer"

export default function MagazinePage() {
  return (
    <>
      <Header />
      <main>
        <CoverSection />
        <EditorNote />
        <MagazinePlan />
        <ContentsSection />
        <TourSection />
        <FeaturesSection />
        <ArtistsSection />
        <ReaderAccessSection />
        <SongsSection />
      </main>
      <Footer />
    </>
  )
}
