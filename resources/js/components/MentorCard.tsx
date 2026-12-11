import { PersonProps } from '@/types';

export default function MentorCard({ name, role, image }: PersonProps) {
    const announced = name !== '';

    return (
        <div className="group relative flex aspect-[4/5] w-full items-end justify-start overflow-hidden rounded-lg bg-gray-900">
            {/* CARD IMAGE */}
            <div className="relative h-full w-full overflow-hidden">
                <img
                    src={image || '/assets/mentors/placeholder-nmj.webp'}
                    alt={announced ? name : ''}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105"
                />
            </div>
            {/* CARD TITLE */}
            <div className="absolute bottom-0 left-0 flex w-full flex-col items-start justify-start gap-1 bg-linear-to-t from-black/70 to-transparent px-6 py-8 sm:px-7 sm:py-9 md:px-8 md:py-10">
                {!announced && (
                    <span className="font-space mb-2 rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">Segera Diumumkan</span>
                )}
                <h3 className="font-space text-xl font-medium text-white md:text-2xl">{announced ? name : 'Special Guest'}</h3>
                <p className="font-space text-sm text-white opacity-60 sm:text-base md:text-lg">{role}</p>
            </div>
        </div>
    );
}
