import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-sm bg-primary-800 text-white">
                <AppLogoIcon className="size-5" />
            </div>
            <div className="ml-1 grid flex-1 text-left">
                <span className="truncate font-heading text-lg leading-tight font-bold text-primary-800">
                    Rawela
                </span>
            </div>
        </>
    );
}
