## Finish the local release candidate

Make each supported build self-contained. Players should be able to launch immediately without supplying an installer or original disc. Package only inputs cleared for the intended distribution. Document missing inputs and any limits on sharing them.

Verify a fresh checkout with documented tools, locked dependencies and versioned inputs. Check hashes for large files. Explain how others can build, host the complete site, and reproduce your checks without your local directories or credentials.

Name the projects, libraries and artwork the port is based on near the top of the README and in the release notes, with links. Put the full text of each applicable license, such as MIT, with its copyright line in the browser build and in every download, not only in the repository. Make the package check fail when a license text is missing. For a project without a license, write “no license stated” with the credit. If the port builds on an existing repository, prepare it as a fork that keeps the original history.

Prepare a README, release notes, artifact paths, checksums and a real gameplay screenshot. Record the version, exact commands, test coverage, unresolved differences and any unverified platforms. Describe how to publish matching source, decompilation where permitted, binaries and a website update with rollback once authorized. Leave publication to a separate instruction.

Run the screen comparison on the release candidate and fix every problem it reports. List the deliberate differences and the screens verified from code only in the README or release notes.

Verify each requested outcome before marking the goal complete. If an external blocker remains, identify what is blocked, the evidence and what would unblock it.
