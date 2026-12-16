export type Constructor<T = any> = new (...args: any[]) => T
export type Token<T = any> = abstract new (...args: any[]) => T

export class Registry {
  private readonly provider: Map<Token, Registry.Provider> = new Map()
  private static instance: Registry

  private constructor() {}

  static getInstance() {
    if (!Registry.instance) {
      Registry.instance = new Registry()
    }

    return Registry.instance
  }

  public register<T>(token: Token<T>, implementation: Constructor<T>) {
    if (this.provider.has(token)) {
      throw new Error(`${token} is already registered`)
    }

    const dependencies =
      Reflect.getMetadata('design:paramtypes', implementation) ?? []

    this.provider.set(token, { implementation, dependencies })
  }

  public resolve<T>(token: Token<T>): InstanceType<Constructor<T>> {
    const provider = this.provider.get(token)

    if (!provider) {
      throw new Error(`${token} isn't registered`)
    }

    const dependencies = provider.dependencies.map((dependency) =>
      this.resolve(dependency),
    )

    return new provider.implementation(...dependencies)
  }
}

export namespace Registry {
  export type Provider = {
    implementation: Constructor
    dependencies: Token[]
  }
}
