# Modular-Application-Refactor

Refactor the persistent study queue into a small dependency-directed module system.
Requirements

    Use at least four cohesive modules with a documented responsibility.
    Keep domain logic independent from document and storage globals.
    Use named exports for the public interfaces.
    Serve the project locally and include no unresolved console errors.
    Submit a dependency diagram and justify one decision not to extract a module.

Minimum test set

    domain module without DOM
    storage round trip
    render empty state
    full integration
