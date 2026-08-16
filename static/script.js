document.addEventListener("DOMContentLoaded", function () {

    /* ====== MENU BUTTON===== */
 
    const menuButton = document.getElementById("menuButton");
    const sidebar = document.getElementById("sidebar");
    if (menuButton && sidebar) {

        menuButton.addEventListener("click", function () {

            sidebar.classList.toggle("sidebar-open");

        });

    }
    /* =======SIDEBAR DROPDOWN MENUS========== */

    const menuParents =
        document.querySelectorAll(".menu-parent");

    menuParents.forEach(function (menuParent) {

        menuParent.addEventListener("click", function () {

            const menuName =
                this.getAttribute("data-menu");

            const submenu =
                document.getElementById(
                    menuName + "-menu"
                );
            if (!submenu) {
                return;
            }
            /* Close other submenus */
            document
                .querySelectorAll(".submenu")
                .forEach(function (item) {
                    if (item !== submenu) {
                        item.classList.remove("show");

                    }

                });
            document
                .querySelectorAll(".menu-parent")
                .forEach(function (item) {

                    if (item !== menuParent) {

                        item.classList.remove("active");

                    }

                });
            submenu.classList.toggle("show");

            menuParent.classList.toggle("active");

        });

    });
   /* ====CLOSE SIDEBAR WHEN CLICKING OUTSIDE===== */

    document.addEventListener("click", function (event) {

        if (
            sidebar &&
            menuButton &&
            sidebar.classList.contains("sidebar-open")
        ) {

            const clickedInsideSidebar =
                sidebar.contains(event.target);

            const clickedMenuButton =
                menuButton.contains(event.target);


            if (
                !clickedInsideSidebar &&
                !clickedMenuButton
            ) {

                sidebar.classList.remove(
                    "sidebar-open"
                );

            }

        }

    });
    /* ====
       CLOSE SIDEBAR AFTER CLICKING A LINK====== */

    const sidebarLinks =
        sidebar
            ? sidebar.querySelectorAll("a")
            : [];
    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 768) {

                sidebar.classList.remove(
                    "sidebar-open"
                );

            }

        });

    });
    /* ====ESCAPE KEY====== */
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (sidebar) {

                sidebar.classList.remove(
                    "sidebar-open"
                );

            }

        }

    });

});