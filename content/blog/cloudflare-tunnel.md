# Cloudflare Tunnel Architecture

Cloudflare Tunnel enables secure remote access
without exposing inbound ports.

## Benefits

- No port forwarding
- Zero Trust access policies
- Identity-based authentication

## Architecture

Internet

↓

Cloudflare

↓

Tunnel

↓

Docker Services

This significantly reduces the attack surface of
self-hosted environments.
