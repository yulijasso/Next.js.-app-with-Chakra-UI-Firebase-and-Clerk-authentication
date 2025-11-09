"use client"

import { SignedIn, SignedOut, SignInButton, useUser } from "@clerk/nextjs"
import { Button, Heading, Box, Text, Stack } from "@chakra-ui/react"

export default function Home() {
  const { user } = useUser()

  return (
    <Box p={8}>
      <SignedOut>
        <Stack gap={4} align="center" py={12}>
          <Heading>Welcome to My App</Heading>
          <Text>Please sign in to continue</Text>
          <SignInButton mode="modal">
            <Button colorScheme="blue" size="lg">
              Sign In
            </Button>
          </SignInButton>
        </Stack>
      </SignedOut>

      <SignedIn>
        <Stack gap={4}>
          <Heading>Hello, {user?.firstName || "there"}! 👋</Heading>
          <Text>You are successfully signed in.</Text>
          <Button colorScheme="blue">Click me</Button>
        </Stack>
      </SignedIn>
    </Box>
  );
}
