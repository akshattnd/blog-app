

export default function AppLayout({ children }: LayoutProps<"/">) {
    return (

        <main className="min-h-[calc(100vh-5rem)] justify-center items-center flex flex-col">{children}</main>

    );
}
