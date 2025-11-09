import { ClerkProvider, SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import { Providers } from "./providers"

export const metadata = {
  title: "My App",
  description: "My App Description",
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html suppressHydrationWarning lang="en">
        <body>
          <Providers>
            <header style={{ padding: "1rem", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>My App</h1>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <SignedOut>
                  <SignInButton mode="modal" />
                  <SignUpButton mode="modal" />
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </header>
            {children}
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  )
}