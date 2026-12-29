import { Head } from '@inertiajs/react';
import { ClosingCta } from '@/components/home/closing-cta';
import { Hero } from '@/components/home/hero';
import { Intro } from '@/components/home/intro';
import { SelectedWork } from '@/components/home/selected-work';
import { ServicesPreview } from '@/components/home/services-preview';

export default function Welcome() {
    return (
        <>
            <Head title="Home">
                <meta
                    name="description"
                    content="Amethyst is a digital agency combining design, technology and creativity to build meaningful digital products."
                />
            </Head>
            <Hero />
            <Intro />
            <ServicesPreview />
            <SelectedWork />
            <ClosingCta />
        </>
    );
}
