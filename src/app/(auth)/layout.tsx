

export default function AppLayout({ children }: LayoutProps<"/">) {
    return (

        <main className="min-h-screen justify-center items-center flex flex-col">{children}</main>

    );
}
